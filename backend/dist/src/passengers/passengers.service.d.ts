import { PrismaService } from "../prisma/prisma.service";
import { CreateRequestDto } from './dto/create-request.dto';
export declare class PassengersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createRequest(passengerId: string, dto: CreateRequestDto): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("generated/prisma/client").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
    getMyRequests(passengerId: string): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("generated/prisma/client").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }[]>;
    getRequestById(passengerId: string, requestId: string): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("generated/prisma/client").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
    cancelRequest(passengerId: string, requestId: string): Promise<{
        destinationLatitude: number;
        destinationLongitude: number;
        id: string;
        status: import("generated/prisma/client").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        pickupLatitude: number;
        pickupLongitude: number;
        passengerId: string;
        driverTripId: string | null;
    }>;
}
