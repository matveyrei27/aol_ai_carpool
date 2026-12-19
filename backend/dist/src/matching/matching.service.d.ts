import { PrismaService } from '../prisma/prisma.service';
import { RoutingService } from '../routing/routing.service';
export declare class MatchingService {
    private readonly prisma;
    private readonly routingService;
    private readonly logger;
    constructor(prisma: PrismaService, routingService: RoutingService);
    getRecommendations(driverId: string, tripId: string, sortBy?: 'distance' | 'time'): Promise<{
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
}
