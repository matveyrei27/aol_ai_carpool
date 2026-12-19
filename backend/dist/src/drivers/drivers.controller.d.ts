import { DriversService } from './drivers.service';
import { CreateTripDto } from './dto/create-trip.dto';
export declare class DriversController {
    private readonly driversService;
    constructor(driversService: DriversService);
    createTrip(request: any, dto: CreateTripDto): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("../../generated/prisma/enums").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
    getMyTrips(request: any): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("../../generated/prisma/enums").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }[]>;
    getTripById(request: any, tripId: string): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("../../generated/prisma/enums").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
    cancelTrip(request: any, tripId: string): Promise<{
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: import("@prisma/client/runtime/client").JsonValue;
        status: import("../../generated/prisma/enums").DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        driverId: string;
    }>;
}
