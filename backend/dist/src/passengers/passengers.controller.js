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
exports.PassengersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const passengers_service_1 = require("./passengers.service");
const create_request_dto_1 = require("./dto/create-request.dto");
const jwt_auth_guard_1 = require("../auth/guard/jwt-auth.guard");
let PassengersController = class PassengersController {
    passengersService;
    constructor(passengersService) {
        this.passengersService = passengersService;
    }
    async createRequest(req, dto) {
        return this.passengersService.createRequest(req.user.sub, dto);
    }
    async getMyRequests(req) {
        return this.passengersService.getMyRequests(req.user.sub);
    }
    async getRequestById(req, id) {
        return this.passengersService.getRequestById(req.user.sub, id);
    }
    async cancelRequest(req, id) {
        return this.passengersService.cancelRequest(req.user.sub, id);
    }
};
exports.PassengersController = PassengersController;
__decorate([
    (0, common_1.Post)('requests'),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a passenger ride request',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Passenger request successfully created',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_request_dto_1.CreateRequestDto]),
    __metadata("design:returntype", Promise)
], PassengersController.prototype, "createRequest", null);
__decorate([
    (0, common_1.Get)('requests'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get all requests belonging to the passenger',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Passenger requests retrieved successfully',
    }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PassengersController.prototype, "getMyRequests", null);
__decorate([
    (0, common_1.Get)('requests/:id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get a specific passenger request',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Passenger request retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Passenger request not found',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PassengersController.prototype, "getRequestById", null);
__decorate([
    (0, common_1.Patch)('requests/:id/cancel'),
    (0, swagger_1.ApiOperation)({
        summary: 'Cancel an available passenger request',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Passenger request cancelled successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Request cannot be cancelled in its current status',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Passenger request not found',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PassengersController.prototype, "cancelRequest", null);
exports.PassengersController = PassengersController = __decorate([
    (0, swagger_1.ApiTags)('Passengers'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('passengers'),
    __metadata("design:paramtypes", [passengers_service_1.PassengersService])
], PassengersController);
//# sourceMappingURL=passengers.controller.js.map