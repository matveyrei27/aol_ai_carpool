"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutingService = void 0;
const common_1 = require("@nestjs/common");
const astar_service_1 = require("./astar.service");
const findNearestNode_1 = require("./model/findNearestNode");
const city_graph_json_1 = __importDefault(require("../../data/city_graph.json"));
let RoutingService = class RoutingService {
    astarService;
    graph;
    constructor(astarService) {
        this.astarService = astarService;
        this.graph = city_graph_json_1.default;
    }
    async calculateRoute(start, destination, mode = 'time') {
        const startNode = (0, findNearestNode_1.findNearestNode)(this.graph, start);
        const destinationNode = (0, findNearestNode_1.findNearestNode)(this.graph, destination);
        if (!startNode || !destinationNode) {
            return null;
        }
        return this.astarService.findPath(this.graph, startNode, destinationNode, mode);
    }
};
exports.RoutingService = RoutingService;
exports.RoutingService = RoutingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [astar_service_1.AstarService])
], RoutingService);
//# sourceMappingURL=routing.service.js.map