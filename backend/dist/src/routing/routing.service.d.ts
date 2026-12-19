import { Coordinate, RouteResult } from './routing.types';
import { AstarService } from './astar.service';
export declare class RoutingService {
    private readonly astarService;
    private readonly graph;
    constructor(astarService: AstarService);
    calculateRoute(start: Coordinate, destination: Coordinate, mode?: 'distance' | 'time'): Promise<RouteResult | null>;
}
