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
}
