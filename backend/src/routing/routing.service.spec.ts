import { Test, TestingModule } from '@nestjs/testing';
import { RoutingService } from './routing.service';
import { AstarService } from './astar.service';
import { findNearestNode } from './model/findNearestNode';
import { haversine } from './model/helperfunction';
import { RoadGraph } from './routing.types';
import graphData from '../../data/city_graph.json';

describe('RoutingService', () => {
  let service: RoutingService;
  const graph = graphData as RoadGraph;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RoutingService, AstarService],
    }).compile();

    service = module.get<RoutingService>(RoutingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('matches brute-force nearest node lookup across sample coordinates', () => {
    const samples = [
      { latitude: -6.22, longitude: 106.65 },
      { latitude: -6.235, longitude: 106.645 },
      { latitude: -6.21, longitude: 106.665 },
      { latitude: -6.25, longitude: 106.62 },
      { latitude: -6.19, longitude: 106.69 },
    ];

    for (const coord of samples) {
      let expected = graph.nodes[0];
      let bestDist = Infinity;
      for (const node of graph.nodes) {
        const d = haversine(
          coord.latitude,
          coord.longitude,
          node.latitude,
          node.longitude,
        );
        if (d < bestDist) {
          bestDist = d;
          expected = node;
        }
      }

      const actual = findNearestNode(graph, coord);
      expect(actual.id).toBe(expected.id);
    }
  });

  it('calculates a route using default time mode and returns geometry', async () => {
    const start = { latitude: -6.222, longitude: 106.65 };
    const dest = { latitude: -6.228, longitude: 106.655 };

    const route = await service.calculateRoute(start, dest);

    expect(route).not.toBeNull();
    expect(route!.distance).toBeGreaterThan(0);
    expect(route!.travelTime).toBeGreaterThan(0);
    expect(route!.geometry.length).toBeGreaterThan(1);
  });
});
