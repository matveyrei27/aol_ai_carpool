import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { PassengerRequest } from 'generated/prisma/client';

@Injectable()
export class PassengersService {
  constructor(private readonly prisma: PrismaService) {}

  async createRequest(passengerId: string, dto: CreateRequestDto) {
    return this.prisma.passengerRequest.create({
      data: {
        passengerId,
        pickupLatitude: dto.pickupLatitude,
        pickupLongitude: dto.pickupLongitude,
        destinationLatitude: dto.destinationLatitude,
        destinationLongitude: dto.destinationLongitude,
      },
    });
  }

  async getMyRequests(passengerId: string) {
    return this.prisma.passengerRequest.findMany({
      where: { passengerId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getRequestById(passengerId: string, requestId: string) {
    const request: PassengerRequest | null =
      await this.prisma.passengerRequest.findUnique({
        where: {
          id: requestId,
          passengerId,
        },
      });

    if (!request) {
      throw new NotFoundException('Passenger request not found');
    }

    return request;
  }

  async cancelRequest(passengerId: string, requestId: string) {
    const request: PassengerRequest | null =
      await this.prisma.passengerRequest.findUnique({
        where: {
          id: requestId,
          passengerId,
        },
      });

    if (!request) {
      throw new NotFoundException('Passenger request not found');
    }

    if (request.status !== 'AVAILABLE') {
      throw new BadRequestException('Only available requests can be cancelled');
    }

    return this.prisma.passengerRequest.update({
      where: { id: requestId, passengerId },
      data: { status: 'CANCELLED' },
    });
  }
}
