import { MatchingService } from './matching.service';
import { GetRecommendationsDto } from './dto/get-recommendations.dto';
export declare class MatchingController {
    private readonly matchingService;
    constructor(matchingService: MatchingService);
    getRecommendations(req: Request & {
        user: {
            sub: string;
        };
    }, tripId: string, dto: GetRecommendationsDto): Promise<void>;
}
