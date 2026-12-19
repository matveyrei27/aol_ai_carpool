import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RoutingService } from 'src/routing/routing.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { DriverTrip } from 'generated/prisma/client';

@Injectable()
export class DriversService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly routingService: RoutingService,
  ) {}

  async createTrip(driverId: string, dto: CreateTripDto) {
    const route = await this.routingService.calculateRoute(
      {
        latitude: dto.startLatitude,
        longitude: dto.startLongitude,
      },
      {
        latitude: dto.destinationLatitude,
        longitude: dto.destinationLongitude,
      },
      'distance',
    );

    if (!route) {
      throw new BadRequestException('Unable to calculate driver route');
    }

    return this.prisma.driverTrip.create({
      data: {
        driverId,

        startLatitude: dto.startLatitude,
        startLongitude: dto.startLongitude,

        destinationLatitude: dto.destinationLatitude,
        destinationLongitude: dto.destinationLongitude,

        originalDistance: route.distance,
        originalTravelTime: route.travelTime,
        routeGeometry: route.geometry,
      },
    });
  }

  async getMyTrips(driverId: string) {
    return this.prisma.driverTrip.findMany({
      where: {
        driverId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getTripById(driverId: string, tripId: string) {
    const trip: DriverTrip | null = await this.prisma.driverTrip.findUnique({
      where: {
        id: tripId,
        driverId,
      },
    });

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    return trip;
  }

  async cancelTrip(driverId: string, tripId: string) {
    const trip: DriverTrip | null = await this.prisma.driverTrip.findUnique({
      where: {
        id: tripId,
        driverId,
      },
    });

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    if (trip.status !== 'AVAILABLE') {
      throw new BadRequestException('Only available trips can be cancelled');
    }

    return this.prisma.driverTrip.update({
      where: {
        id: tripId,
      },
      data: {
        status: 'CANCELLED',
      },
    });
  }
}
