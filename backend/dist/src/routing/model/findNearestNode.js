"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findNearestNode = findNearestNode;
const helperfunction_1 = require("./helperfunction");
function findNearestNode(graph, coord) {
    let nearest = null;
    let minDistance = Infinity;
    for (const node of graph.nodes) {
        const distance = (0, helperfunction_1.haversine)(coord.latitude, coord.longitude, node.latitude, node.longitude);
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
//# sourceMappingURL=findNearestNode.js.map