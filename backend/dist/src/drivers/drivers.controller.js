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
exports.DriversController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guard/jwt-auth.guard");
const drivers_service_1 = require("./drivers.service");
const create_trip_dto_1 = require("./dto/create-trip.dto");
let DriversController = class DriversController {
    driversService;
    constructor(driversService) {
        this.driversService = driversService;
    }
    async createTrip(request, dto) {
        const driverId = request.user.sub;
        return this.driversService.createTrip(driverId, dto);
    }
    async getMyTrips(request) {
        const driverId = request.user.sub;
        return this.driversService.getMyTrips(driverId);
    }
    async getTripById(request, tripId) {
        const driverId = request.user.sub;
        return this.driversService.getTripById(driverId, tripId);
    }
    async cancelTrip(request, tripId) {
        const driverId = request.user.sub;
        return this.driversService.cancelTrip(driverId, tripId);
    }
};
exports.DriversController = DriversController;
__decorate([
    (0, common_1.Post)('trips'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a driver trip',
        description: 'Creates a trip and calculates its baseline route.',
    }),
    (0, swagger_1.ApiBody)({ type: create_trip_dto_1.CreateTripDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Driver trip successfully created.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid coordinates or route calculation failed.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Authentication required.',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_trip_dto_1.CreateTripDto]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "createTrip", null);
__decorate([
    (0, common_1.Get)('trips'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all trips belonging to the authenticated driver',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved driver trips.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Authentication required.',
    }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "getMyTrips", null);
__decorate([
    (0, common_1.Get)('trips/:id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get a specific driver trip',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Driver trip ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Trip successfully retrieved.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Trip not found.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Authentication required.',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "getTripById", null);
__decorate([
    (0, common_1.Patch)('trips/:id/cancel'),
    (0, swagger_1.ApiOperation)({
        summary: 'Cancel a driver trip',
    }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'Driver trip ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Trip successfully cancelled.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Trip cannot be cancelled in its current status.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Trip not found.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Authentication required.',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "cancelTrip", null);
exports.DriversController = DriversController = __decorate([
    (0, swagger_1.ApiTags)('Driver'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('drivers'),
    __metadata("design:paramtypes", [drivers_service_1.DriversService])
], DriversController);
//# sourceMappingURL=drivers.controller.js.map