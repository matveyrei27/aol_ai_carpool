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
        passengerRequestId: string | null;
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
        passengerRequestId: string | null;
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
        passengerRequestId: string | null;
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
        passengerRequestId: string | null;
    }>;
}
