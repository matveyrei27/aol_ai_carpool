import { MatchingService } from './matching.service';
import { GetRecommendationsDto } from './dto/get-recommendations.dto';
export declare class MatchingController {
    private readonly matchingService;
    constructor(matchingService: MatchingService);
    getRecommendations(req: Request & {
        user: {
            sub: string;
        };
    }, tripId: string, dto: GetRecommendationsDto): Promise<{
        tripId: string;
        sortBy: "distance" | "time";
        originalDistance: number;
        originalTravelTime: number;
        totalRecommendations: number;
        recommendations: {
            requestId: string;
            passengerId: string;
            pickup: {
                latitude: number;
                longitude: number;
            };
            destination: {
                latitude: number;
                longitude: number;
            };
            candidateDistance: number;
            candidateTravelTime: number;
            addedDistance: number;
            addedTravelTime: number;
        }[];
    }>;
    acceptPassenger(req: Request & {
        user: {
            sub: string;
        };
    }, tripId: string, requestId: string): Promise<{
        message: string;
        driverTrip: {
            id: string;
            startLatitude: number;
            startLongitude: number;
            destinationLatitude: number;
            destinationLongitude: number;
            originalDistance: number;
            originalTravelTime: number;
            routeGeometry: import("@prisma/client/runtime/client").JsonValue;
            status: import("../../generated/prisma/enums").DriverTripStatus;
            createdAt: Date;
            updatedAt: Date;
            driverId: string;
        } | null;
        passengerRequest: {
            id: string;
            destinationLatitude: number;
            destinationLongitude: number;
            status: import("../../generated/prisma/enums").PassengerRequestStatus;
            createdAt: Date;
            updatedAt: Date;
            passengerId: string;
            pickupLatitude: number;
            pickupLongitude: number;
            driverTripId: string | null;
        } | null;
    }>;
}
