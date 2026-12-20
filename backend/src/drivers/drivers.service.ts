import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RoutingService } from 'src/routing/routing.service';
import { CreateTripDto } from './dto/create-trip.dto';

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
      'time',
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
      include: {
        passengerRequest: {
          include: {
            passenger: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async getMyTrips(driverId: string) {
    return this.prisma.driverTrip.findMany({
      where: {
        driverId,
      },
      include: {
        passengerRequest: {
          include: {
            passenger: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getTripById(driverId: string, tripId: string) {
    const trip = await this.prisma.driverTrip.findUnique({
      where: {
        id: tripId,
        driverId,
      },
      include: {
        passengerRequest: {
          include: {
            passenger: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    return trip;
  }

  async cancelTrip(driverId: string, tripId: string) {
    const trip = await this.prisma.driverTrip.findUnique({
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

  async startTrip(driverId: string, tripId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Find the trip and verify ownership.
      const trip = await tx.driverTrip.findFirst({
        where: {
          id: tripId,
          driverId,
        },
        include: {
          passengerRequest: true,
        },
      });

      if (!trip) {
        throw new NotFoundException('Driver trip not found.');
      }

      // 2. Check the driver's trip status.
      if (trip.status !== 'MATCHED') {
        throw new ConflictException('Only matched trips can be started.');
      }

      // 3. Check the associated passenger request.
      const passengerRequest = trip.passengerRequest;

      if (!passengerRequest) {
        throw new ConflictException(
          'This trip does not have an associated passenger request.',
        );
      }

      if (passengerRequest.status !== 'MATCHED') {
        throw new ConflictException(
          'The passenger request is not in MATCHED status.',
        );
      }

      // 4. Update the driver trip.
      const tripUpdate = await tx.driverTrip.updateMany({
        where: {
          id: tripId,
          driverId,
          status: 'MATCHED',
        },
        data: {
          status: 'IN_PROGRESS',
        },
      });

      if (tripUpdate.count !== 1) {
        throw new ConflictException(
          'The driver trip status has changed. Please try again.',
        );
      }

      // 5. Update the passenger request.
      const requestUpdate = await tx.passengerRequest.updateMany({
        where: {
          id: passengerRequest.id,
          driverTripId: tripId,
          status: 'MATCHED',
        },
        data: {
          status: 'IN_PROGRESS',
        },
      });

      if (requestUpdate.count !== 1) {
        throw new ConflictException(
          'The passenger request status has changed. Please try again.',
        );
      }

      // 6. Return the updated trip and passenger request.
      return tx.driverTrip.findUnique({
        where: {
          id: tripId,
        },
        include: {
          passengerRequest: true,
        },
      });
    });
  }

  async completeTrip(driverId: string, tripId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Find the trip and verify ownership.
      const trip = await tx.driverTrip.findFirst({
        where: {
          id: tripId,
          driverId,
        },
        include: {
          passengerRequest: true,
        },
      });

      if (!trip) {
        throw new NotFoundException('Driver trip not found.');
      }

      // 2. Verify the trip is currently IN_PROGRESS.
      if (trip.status !== 'IN_PROGRESS') {
        throw new ConflictException(
          'Only trips that are currently in progress can be completed.',
        );
      }

      // 3. Verify the associated passenger request.
      const passengerRequest = trip.passengerRequest;

      if (!passengerRequest) {
        throw new ConflictException(
          'This trip does not have an associated passenger request.',
        );
      }

      if (passengerRequest.status !== 'IN_PROGRESS') {
        throw new ConflictException(
          'The passenger request is not in IN_PROGRESS status.',
        );
      }

      // 4. Update the driver trip.
      const tripUpdate = await tx.driverTrip.updateMany({
        where: {
          id: tripId,
          driverId,
          status: 'IN_PROGRESS',
        },
        data: {
          status: 'COMPLETED',
        },
      });

      if (tripUpdate.count !== 1) {
        throw new ConflictException(
          'The driver trip status has changed. Please try again.',
        );
      }

      // 5. Update the passenger request.
      const requestUpdate = await tx.passengerRequest.updateMany({
        where: {
          id: passengerRequest.id,
          driverTripId: tripId,
          status: 'IN_PROGRESS',
        },
        data: {
          status: 'COMPLETED',
        },
      });

      if (requestUpdate.count !== 1) {
        throw new ConflictException(
          'The passenger request status has changed. Please try again.',
        );
      }

      // 6. Return the updated records.
      return tx.driverTrip.findUnique({
        where: {
          id: tripId,
        },
        include: {
          passengerRequest: true,
        },
      });
    });
  }
}
