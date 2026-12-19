import { PrismaService } from "../prisma/prisma.service";
import { RoutingService } from "../routing/routing.service";
import { CreateTripDto } from './dto/create-trip.dto';
export declare class DriversService {
    private readonly prisma;
    private readonly routingService;
    constructor(prisma: PrismaService, routingService: RoutingService);
    createTrip(driverId: string, dto: CreateTripDto): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
        passengerRequestId: string | null;
    }>;
    getMyTrips(driverId: string): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
        passengerRequestId: string | null;
    }[]>;
    getTripById(driverId: string, tripId: string): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
        passengerRequestId: string | null;
    }>;
    cancelTrip(driverId: string, tripId: string): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("generated/prisma/client").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
        passengerRequestId: string | null;
    }>;
}
