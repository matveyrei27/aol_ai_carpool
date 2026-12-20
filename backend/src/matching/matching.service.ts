import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
  UnprocessableEntityException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { RoutingService } from '../routing/routing.service';
import { combineRouteGeometries } from '../routing/model/helperfunction';
import { Coordinate, GeoPoint } from '../routing/routing.types';

interface CombinedRouteDetails {
  candidateDistance: number;
  candidateTravelTime: number;
  candidateGeometry: GeoPoint[];
}

@Injectable()
export class MatchingService {
  private readonly logger = new Logger(MatchingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly routingService: RoutingService,
  ) {}

  private async calculateCombinedRoute(
    driverStart: Coordinate,
    pickup: Coordinate,
    passengerDestination: Coordinate,
    driverDestination: Coordinate,
    mode: 'distance' | 'time',
  ): Promise<CombinedRouteDetails | null> {
    // A -> B
    const routeToPickup = await this.routingService.calculateRoute(
      driverStart,
      pickup,
      mode,
    );

    if (!routeToPickup) {
      return null;
    }

    // B -> C
    const passengerRoute = await this.routingService.calculateRoute(
      pickup,
      passengerDestination,
      mode,
    );

    if (!passengerRoute) {
      return null;
    }

    // C -> D
    const routeToDestination = await this.routingService.calculateRoute(
      passengerDestination,
      driverDestination,
      mode,
    );

    if (!routeToDestination) {
      return null;
    }

    return {
      candidateDistance:
        routeToPickup.distance +
        passengerRoute.distance +
        routeToDestination.distance,
      candidateTravelTime:
        routeToPickup.travelTime +
        passengerRoute.travelTime +
        routeToDestination.travelTime,
      candidateGeometry: combineRouteGeometries([
        routeToPickup.geometry,
        passengerRoute.geometry,
        routeToDestination.geometry,
      ]),
    };
  }

  async getRecommendations(
    driverId: string,
    tripId: string,
    sortBy: 'distance' | 'time' = 'time',
  ) {
    // 1. Retrieve the driver's trip
    const driverTrip = await this.prisma.driverTrip.findFirst({
      where: {
        id: tripId,
        driverId,
      },
    });

    if (!driverTrip) {
      throw new NotFoundException('Driver trip not found');
    }

    if (driverTrip.status !== 'AVAILABLE') {
      throw new BadRequestException(
        'Only available trips can search for passengers',
      );
    }

    // 2. Define the driver's original route
    const driverStart: Coordinate = {
      latitude: driverTrip.startLatitude,
      longitude: driverTrip.startLongitude,
    };

    const driverDestination: Coordinate = {
      latitude: driverTrip.destinationLatitude,
      longitude: driverTrip.destinationLongitude,
    };

    // 3. Calculate the original route (A -> D)
    const originalRoute = await this.routingService.calculateRoute(
      driverStart,
      driverDestination,
      sortBy,
    );

    if (!originalRoute) {
      throw new UnprocessableEntityException(
        'Unable to calculate the original driver route',
      );
    }

    // 4. Retrieve available passenger requests (excluding the driver's own)
    const passengerRequests = await this.prisma.passengerRequest.findMany({
      where: {
        status: 'AVAILABLE',
        passengerId: {
          not: driverId,
        },
      },
      include: {
        passenger: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // 5. Calculate candidate routes for each passenger
    const results = await Promise.all(
      passengerRequests.map(async (request) => {
        try {
          const pickup: Coordinate = {
            latitude: request.pickupLatitude,
            longitude: request.pickupLongitude,
          };

          const destination: Coordinate = {
            latitude: request.destinationLatitude,
            longitude: request.destinationLongitude,
          };

          const combined = await this.calculateCombinedRoute(
            driverStart,
            pickup,
            destination,
            driverDestination,
            sortBy,
          );

          if (!combined) {
            return null;
          }

          const addedDistance =
            combined.candidateDistance - originalRoute.distance;
          const addedTravelTime =
            combined.candidateTravelTime - originalRoute.travelTime;

          return {
            requestId: request.id,
            passengerId: request.passengerId,
            passengerName: request.passenger.name,
            pickup,
            destination,
            candidateDistance: combined.candidateDistance,
            candidateTravelTime: combined.candidateTravelTime,
            addedDistance,
            addedTravelTime,
            candidateGeometry: combined.candidateGeometry,
          };
        } catch (error) {
          this.logger.warn(
            `Skipping passenger request ${request.id}: ${
              error instanceof Error ? error.message : String(error)
            }`,
          );

          return null;
        }
      }),
    );

    const recommendations = results.filter(
      (recommendation) => recommendation !== null,
    );

    recommendations.sort((a, b) => {
      if (sortBy === 'distance') {
        return a.addedDistance - b.addedDistance;
      }

      return a.addedTravelTime - b.addedTravelTime;
    });

    return {
      tripId,
      sortBy,
      originalDistance: originalRoute.distance,
      originalTravelTime: originalRoute.travelTime,
      originalGeometry: originalRoute.geometry,
      totalRecommendations: recommendations.length,
      recommendations,
    };
  }

  async acceptPassenger(driverId: string, tripId: string, requestId: string) {
    // 1. Pre-validate trip & request and compute the combined route outside the DB transaction
    const existingTrip = await this.prisma.driverTrip.findFirst({
      where: {
        id: tripId,
        driverId,
      },
    });

    if (!existingTrip) {
      throw new NotFoundException('Driver trip not found');
    }

    if (existingTrip.status !== 'AVAILABLE') {
      throw new BadRequestException('Driver trip is no longer available');
    }

    const existingRequest = await this.prisma.passengerRequest.findUnique({
      where: { id: requestId },
    });

    if (!existingRequest) {
      throw new NotFoundException('Passenger request not found');
    }

    if (existingRequest.passengerId === driverId) {
      throw new BadRequestException(
        'You cannot accept your own passenger request',
      );
    }

    if (
      existingRequest.status !== 'AVAILABLE' ||
      existingRequest.driverTripId !== null
    ) {
      throw new BadRequestException(
        'Passenger request is no longer available',
      );
    }

    const combined = await this.calculateCombinedRoute(
      {
        latitude: existingTrip.startLatitude,
        longitude: existingTrip.startLongitude,
      },
      {
        latitude: existingRequest.pickupLatitude,
        longitude: existingRequest.pickupLongitude,
      },
      {
        latitude: existingRequest.destinationLatitude,
        longitude: existingRequest.destinationLongitude,
      },
      {
        latitude: existingTrip.destinationLatitude,
        longitude: existingTrip.destinationLongitude,
      },
      'time',
    );

    if (!combined) {
      throw new UnprocessableEntityException(
        'Unable to calculate a combined route for this passenger request',
      );
    }

    // 2. Atomically reserve both records and save the combined route geometry on DriverTrip
    return this.prisma.$transaction(async (tx) => {
      const tripUpdate = await tx.driverTrip.updateMany({
        where: {
          id: tripId,
          driverId,
          status: 'AVAILABLE',
        },
        data: {
          status: 'MATCHED',
          routeGeometry: combined.candidateGeometry,
        },
      });

      if (tripUpdate.count !== 1) {
        throw new BadRequestException('Driver trip is no longer available');
      }

      const requestUpdate = await tx.passengerRequest.updateMany({
        where: {
          id: requestId,
          status: 'AVAILABLE',
          driverTripId: null,
        },
        data: {
          status: 'MATCHED',
          driverTripId: tripId,
        },
      });

      if (requestUpdate.count !== 1) {
        throw new BadRequestException(
          'Passenger request is no longer available',
        );
      }

      const updatedTrip = await tx.driverTrip.findUnique({
        where: { id: tripId },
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

      const updatedRequest = await tx.passengerRequest.findUnique({
        where: { id: requestId },
        include: {
          passenger: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      return {
        message: 'Passenger successfully accepted',
        driverTrip: updatedTrip,
        passengerRequest: updatedRequest,
        combinedDistance: combined.candidateDistance,
        combinedTravelTime: combined.candidateTravelTime,
        addedDistance:
          combined.candidateDistance - existingTrip.originalDistance,
        addedTravelTime:
          combined.candidateTravelTime - existingTrip.originalTravelTime,
      };
    });
  }
}
