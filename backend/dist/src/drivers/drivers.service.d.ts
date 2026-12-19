import { PrismaService } from "../prisma/prisma.service";
import { RoutingService } from "../routing/routing.service";
import { CreateTripDto } from './dto/create-trip.dto';
export declare class DriversService {
    private readonly prisma;
    private readonly routingService;
    constructor(prisma: PrismaService, routingService: RoutingService);
    createTrip(driverId: string, dto: CreateTripDto): Promise<{
        id: string;
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
    getMyTrips(driverId: string): Promise<{
        id: string;
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }[]>;
    getTripById(driverId: string, tripId: string): Promise<{
        id: string;
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
    cancelTrip(driverId: string, tripId: string): Promise<{
        id: string;
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
}
