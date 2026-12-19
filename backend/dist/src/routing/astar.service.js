"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AstarService = void 0;
const common_1 = require("@nestjs/common");
const datastructures_1 = require("./model/datastructures");
const helperfunction_1 = require("./model/helperfunction");
let AstarService = class AstarService {
    buildAdjacencyList(graph) {
        const adjacency = new Map();
        for (const node of graph.nodes) {
            adjacency.set(node.id, []);
        }
        for (const edge of graph.edges) {
            adjacency.get(edge.from)?.push(edge);
        }
        return adjacency;
    }
    findPath(graph, start, destination, mode = "distance") {
        const nodes = new Map(graph.nodes.map(node => [node.id, node]));
        const startId = start.id;
        const destinationId = destination.id;
        const adjacency = this.buildAdjacencyList(graph);
        if (!start || !destination)
            throw new Error("Invalid start or destination");
        const getWeight = (edge) => {
            return mode === "distance" ? edge.distance : edge.travelTime;
        };
        const gScore = new Map();
        const cameFrom = new Map();
        const openSet = new datastructures_1.MinHeap();
        gScore.set(startId, 0);
        openSet.push({
            id: startId,
            priority: (0, helperfunction_1.heuristic)(start, destination, mode)
        });
        while (!openSet.isEmpty()) {
            const currentItem = openSet.pop();
            const currentId = currentItem.id;
            const current = nodes.get(currentId);
            const currentG = gScore.get(currentId);
            const expectedPriority = currentG + (0, helperfunction_1.heuristic)(current, destination, mode);
            if (currentItem.priority >
                expectedPriority + 1e-9) {
                continue;
            }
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
                        edge: edge
                    });
                    const neighbor = nodes.get(neighborId);
                    const fScore = tentativeG +
                        (0, helperfunction_1.heuristic)(neighbor, destination, mode);
                    openSet.push({
                        id: neighborId,
                        priority: fScore
                    });
                }
            }
        }
        if (!gScore.has(destinationId)) {
            return null;
        }
        const path = [];
        const routeEdges = [];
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
        const totalDistance = routeEdges.reduce((sum, edge) => sum + edge.distance, 0);
        const totalTime = routeEdges.reduce((sum, edge) => sum + edge.travelTime, 0);
        const routeGeometry = [];
        for (const edge of routeEdges) {
            for (const coordinate of edge.geometry) {
                const previous = routeGeometry[routeGeometry.length - 1];
                if (!previous ||
                    previous[0] !== coordinate[0] ||
                    previous[1] !== coordinate[1]) {
                    routeGeometry.push(coordinate);
                }
            }
        }
        return {
            distance: totalDistance,
            travelTime: totalTime,
            path: path,
            geometry: routeGeometry,
        };
    }
};
exports.AstarService = AstarService;
exports.AstarService = AstarService = __decorate([
    (0, common_1.Injectable)()
], AstarService);
//# sourceMappingURL=astar.service.js.map