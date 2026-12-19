import { Request } from 'express';
import { PassengersService } from './passengers.service';
import { CreateRequestDto } from './dto/create-request.dto';
export declare class PassengersController {
    private readonly passengersService;
    constructor(passengersService: PassengersService);
    createRequest(req: Request & {
        user: {
            sub: string;
        };
    }, dto: CreateRequestDto): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
    getMyRequests(req: Request & {
        user: {
            sub: string;
        };
    }): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }[]>;
    getRequestById(req: Request & {
        user: {
            sub: string;
        };
    }, id: string): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
    cancelRequest(req: Request & {
        user: {
            sub: string;
        };
    }, id: string): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
}
