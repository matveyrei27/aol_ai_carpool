import { Injectable } from '@nestjs/common';
import {
  Coordinate,
  RoadGraph,
  RouteResult
} from './routing.types';
import { AstarService } from './astar.service';
import { findNearestNode } from './model/findNearestNode';
import graphData from '../../data/city_graph.json';

@Injectable()
export class RoutingService {
  private readonly graph: RoadGraph;
  
  constructor(
    private readonly astarService: AstarService,
  ) {
    this.graph = graphData as RoadGraph;
  }

  async calculateRoute(
    start: Coordinate,
    destination: Coordinate,
    mode: 'distance' | 'time' = 'time'
  ): Promise<RouteResult | null> {

    // 1. Find the nearest graph node to start
    // 2. Find the nearest graph node to destination
    // 3. Run your A* implementation
    // 4. Calculate total distance and travel time
    // 5. Return the result

    const startNode = findNearestNode(
      this.graph,
      start,
    )
    const destinationNode = findNearestNode(
      this.graph,
      destination,
    )
    
    if (!startNode || !destinationNode) {
      return null;
    }

    return this.astarService.findPath(
      this.graph,
      startNode,
      destinationNode,
      mode
    );
  }
}