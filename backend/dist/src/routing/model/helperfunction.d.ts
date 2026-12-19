import { RoadNode } from "../routing.types";
export declare function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number;
export declare function heuristic(current: RoadNode, destination: RoadNode, mode: "distance" | "time"): number;
