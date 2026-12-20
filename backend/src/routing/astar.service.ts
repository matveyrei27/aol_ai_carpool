import { Injectable } from '@nestjs/common';
import { MinHeap } from './model/datastructures';
import { combineRouteGeometries, heuristic } from './model/helperfunction';
import {
  RoadEdge,
  RoadGraph,
  RoadNode,
  RouteResult,
} from './routing.types';

interface GraphIndex {
  nodes: Map<string, RoadNode>;
  adjacency: Map<string, RoadEdge[]>;
}

@Injectable()
export class AstarService {
  private readonly graphIndexCache = new WeakMap<RoadGraph, GraphIndex>();

  private getGraphIndex(graph: RoadGraph): GraphIndex {
    const cached = this.graphIndexCache.get(graph);
    if (cached) {
      return cached;
    }

    const nodes = new Map<string, RoadNode>();
    const adjacency = new Map<string, RoadEdge[]>();

    for (const node of graph.nodes) {
      nodes.set(node.id, node);
      adjacency.set(node.id, []);
    }

    for (const edge of graph.edges) {
      adjacency.get(edge.from)?.push(edge);
    }

    const index: GraphIndex = { nodes, adjacency };
    this.graphIndexCache.set(graph, index);
    return index;
  }

  public findPath(
    graph: RoadGraph,
    start: RoadNode,
    destination: RoadNode,
    mode: 'distance' | 'time' = 'time',
  ): RouteResult | null {
    if (!start || !destination) throw new Error('Invalid start or destination');

    const { nodes, adjacency } = this.getGraphIndex(graph);

    const startId = start.id;
    const destinationId = destination.id;

    const getWeight = (edge: RoadEdge) => {
      return mode === 'distance' ? edge.distance : edge.travelTime;
    };

    const gScore = new Map<string, number>();

    const cameFrom = new Map<string, { previous: string; edge: RoadEdge }>();

    const openSet = new MinHeap();

    gScore.set(startId, 0);

    openSet.push({
      id: startId,
      priority: heuristic(start, destination, mode),
    });

    while (!openSet.isEmpty()) {
      const currentItem = openSet.pop()!;

      const currentId = currentItem.id;

      const current = nodes.get(currentId)!;

      const currentG = gScore.get(currentId)!;

      // Ignore outdated heap entries
      const expectedPriority = currentG + heuristic(current, destination, mode);

      if (currentItem.priority > expectedPriority + 1e-9) {
        continue;
      }

      // Destination reached
      if (currentId === destinationId) {
        break;
      }

      const neighbors = adjacency.get(currentId) ?? [];

      for (const edge of neighbors) {
        const neighborId = edge.to;

        const tentativeG = currentG + getWeight(edge);

        const oldG = gScore.get(neighborId) ?? Infinity;

        if (tentativeG < oldG) {
          gScore.set(neighborId, tentativeG);

          cameFrom.set(neighborId, {
            previous: currentId,
            edge: edge,
          });

          const neighbor = nodes.get(neighborId)!;

          const fScore = tentativeG + heuristic(neighbor, destination, mode);

          openSet.push({
            id: neighborId,
            priority: fScore,
          });
        }
      }
    }

    // No route found
    if (!gScore.has(destinationId)) {
      return null;
    }

    // Reconstruct the route
    const path: string[] = [];
    const routeEdges: RoadEdge[] = [];

    let currentId = destinationId;

    path.push(currentId);

    while (currentId !== startId) {
      const parent = cameFrom.get(currentId);

      if (!parent) {
        return null;
      }

      routeEdges.push(parent.edge);

      currentId = parent.previous;

      path.push(currentId);
    }

    path.reverse();
    routeEdges.reverse();

    // Calculate both metrics, regardless of optimization mode
    const totalDistance = routeEdges.reduce(
      (sum, edge) => sum + edge.distance,
      0,
    );

    const totalTime = routeEdges.reduce(
      (sum, edge) => sum + edge.travelTime,
      0,
    );

    // Combine road geometries for map display
    const routeGeometry = combineRouteGeometries(
      routeEdges.map((edge) => edge.geometry),
    );

    return {
      distance: totalDistance,
      travelTime: totalTime,
      path: path,
      geometry: routeGeometry,
    };
  }
}
