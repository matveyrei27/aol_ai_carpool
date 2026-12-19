import { PrismaService } from "../prisma/prisma.service";
import { CreateRequestDto } from './dto/create-request.dto';
export declare class PassengersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createRequest(passengerId: string, dto: CreateRequestDto): Promise<{
        id: string;
        pickupLatitude: number;
        pickupLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        passengerId: string;
    }>;
    getMyRequests(passengerId: string): Promise<{
        id: string;
        pickupLatitude: number;
        pickupLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        status: import("../../generated/prisma/enums").PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        passengerId: string;
    }[]>;
}
