"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const city_graph_json_1 = __importDefault(require("../../../data/city_graph.json"));
const graph = city_graph_json_1.default;
for (const node of graph.nodes) {
    console.log(node);
}
//# sourceMappingURL=testscript.js.map