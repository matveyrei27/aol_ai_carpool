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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const matching_service_1 = require("./matching.service");
const jwt_auth_guard_1 = require("../auth/guard/jwt-auth.guard");
const get_recommendations_dto_1 = require("./dto/get-recommendations.dto");
let MatchingController = class MatchingController {
    matchingService;
    constructor(matchingService) {
        this.matchingService = matchingService;
    }
    async getRecommendations(req, tripId, dto) {
        return this.matchingService.getRecommendations(req.user.sub, tripId, dto.sortBy);
    }
    async acceptPassenger(req, tripId, requestId) {
        return this.matchingService.acceptPassenger(req.user.sub, tripId, requestId);
    }
};
exports.MatchingController = MatchingController;
__decorate([
    (0, common_1.Get)('trips/:tripId/recommendations'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get passenger recommendations for a driver trip',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tripId',
        description: "ID of the driver's trip",
    }),
    (0, swagger_1.ApiQuery)({
        name: 'sortBy',
        required: false,
        enum: ['distance', 'time'],
        description: 'Sort recommendations by added distance or travel time',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Passenger recommendations retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Driver trip not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Driver trip is not available',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, get_recommendations_dto_1.GetRecommendationsDto]),
    __metadata("design:returntype", Promise)
], MatchingController.prototype, "getRecommendations", null);
__decorate([
    (0, common_1.Patch)('trips/:tripId/accept/:requestId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Accept a passenger request for a driver trip',
    }),
    (0, swagger_1.ApiParam)({
        name: 'tripId',
        description: "ID of the driver's trip",
    }),
    (0, swagger_1.ApiParam)({
        name: 'requestId',
        description: 'ID of the passenger request',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Passenger successfully accepted',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Trip or passenger request is no longer available',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Trip or passenger request not found',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('requestId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], MatchingController.prototype, "acceptPassenger", null);
exports.MatchingController = MatchingController = __decorate([
    (0, swagger_1.ApiTags)('Matching'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('matching'),
    __metadata("design:paramtypes", [matching_service_1.MatchingService])
], MatchingController);
//# sourceMappingURL=matching.controller.js.map