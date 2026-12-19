import { haversine } from "./helperfunction";
import { Coordinate, RoadGraph, RoadNode } from "../routing.types";

export function findNearestNode(
    graph: RoadGraph,
    coord: Coordinate
): RoadNode {

    let nearest: RoadNode | null = null;
    let minDistance = Infinity;

    for (const node of graph.nodes) {

        const distance = haversine(
            coord.latitude,
            coord.longitude,
            node.latitude,
            node.longitude
        );

        if (distance < minDistance) {
            minDistance = distance;
            nearest = node;
        }
    }

    if (!nearest) {
        throw new Error("No graph nodes available");
    }

    return nearest;
}