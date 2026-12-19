import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { RoutingService } from '../src/routing/routing.service';
import {
  DriverTripStatus,
  PassengerRequestStatus,
  Prisma,
} from '../generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { AstarService } from 'src/routing/astar.service';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const prisma = app.get(PrismaService);
    const astarService = new AstarService();
    const routingService = new RoutingService(astarService);

    console.log('AstarService:', (routingService as any).astarService);

    // Existing users
    const johnId = 'cmxsq34vg0000ahvqjme4pp28';
    const matveyId = 'cmxufk4it0000xmvqjyua1jk3';
    const matvey2Id = 'cmxuk1gp40000i7vqz4ys5ba2';

    // Coordinates
    const johnStart = {
      latitude: -6.2231705741354855,
      longitude: 106.64945284414424,
    };

    const johnDestination = {
      latitude: -6.220299018032213,
      longitude: 106.6618106665722,
    };

    const matveyPickup = {
      latitude: -6.224162700775329,
      longitude: 106.65159484179814,
    };

    const matveyDestination = {
      latitude: -6.227723289902227,
      longitude: 106.65516059718725,
    };

    const matvey2Pickup = {
      latitude: -6.228084028556127,
      longitude: 106.65058986335916,
    };

    // Calculate John's original route using your A* implementation
    const originalRoute = await routingService.calculateRoute(
      johnStart,
      johnDestination,
      'distance',
    );

    if (!originalRoute) {
      throw new Error("Unable to calculate John Doe's original route.");
    }

    // Create or update John's driver trip
    await prisma.driverTrip.upsert({
      where: {
        id: 'seed_john_binus_skyhouse',
      },
      create: {
        id: 'seed_john_binus_skyhouse',
        driverId: johnId,
        startLatitude: johnStart.latitude,
        startLongitude: johnStart.longitude,
        destinationLatitude: johnDestination.latitude,
        destinationLongitude: johnDestination.longitude,
        originalDistance: originalRoute.distance,
        originalTravelTime: originalRoute.travelTime,
        routeGeometry: originalRoute.geometry as Prisma.InputJsonValue,
        status: DriverTripStatus.AVAILABLE,
      },
      update: {
        driverId: johnId,
        startLatitude: johnStart.latitude,
        startLongitude: johnStart.longitude,
        destinationLatitude: johnDestination.latitude,
        destinationLongitude: johnDestination.longitude,
        originalDistance: originalRoute.distance,
        originalTravelTime: originalRoute.travelTime,
        routeGeometry: originalRoute.geometry as Prisma.InputJsonValue,
        status: DriverTripStatus.AVAILABLE,
      },
    });

    // Create or update Matvey's passenger request
    await prisma.passengerRequest.upsert({
      where: {
        id: 'seed_matvey_pg_mcd',
      },
      create: {
        id: 'seed_matvey_pg_mcd',
        passengerId: matveyId,
        pickupLatitude: matveyPickup.latitude,
        pickupLongitude: matveyPickup.longitude,
        destinationLatitude: matveyDestination.latitude,
        destinationLongitude: matveyDestination.longitude,
        status: PassengerRequestStatus.AVAILABLE,
      },
      update: {
        passengerId: matveyId,
        pickupLatitude: matveyPickup.latitude,
        pickupLongitude: matveyPickup.longitude,
        destinationLatitude: matveyDestination.latitude,
        destinationLongitude: matveyDestination.longitude,
        status: PassengerRequestStatus.AVAILABLE,
        driverTripId: null,
      },
    });

    // Create or update Matvey2's passenger request
    await prisma.passengerRequest.upsert({
      where: {
        id: 'seed_matvey2_monday_mcd',
      },
      create: {
        id: 'seed_matvey2_monday_mcd',
        passengerId: matvey2Id,
        pickupLatitude: matvey2Pickup.latitude,
        pickupLongitude: matvey2Pickup.longitude,
        destinationLatitude: matveyDestination.latitude,
        destinationLongitude: matveyDestination.longitude,
        status: PassengerRequestStatus.AVAILABLE,
      },
      update: {
        passengerId: matvey2Id,
        pickupLatitude: matvey2Pickup.latitude,
        pickupLongitude: matvey2Pickup.longitude,
        destinationLatitude: matveyDestination.latitude,
        destinationLongitude: matveyDestination.longitude,
        status: PassengerRequestStatus.AVAILABLE,
        driverTripId: null,
      },
    });

    console.log('Seeding completed successfully!');
  } finally {
    await app.close();
  }
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
