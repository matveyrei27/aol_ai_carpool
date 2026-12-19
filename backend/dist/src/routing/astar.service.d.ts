import { RoadGraph, RoadNode, RouteResult } from "./routing.types";
export declare class AstarService {
    private buildAdjacencyList;
    findPath(graph: RoadGraph, start: RoadNode, destination: RoadNode, mode?: "distance" | "time"): RouteResult | null;
}
