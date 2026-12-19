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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassengersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PassengersService = class PassengersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createRequest(passengerId, dto) {
        return this.prisma.passengerRequest.create({
            data: {
                passengerId,
                pickupLatitude: dto.pickupLatitude,
                pickupLongitude: dto.pickupLongitude,
                destinationLatitude: dto.destinationLatitude,
                destinationLongitude: dto.destinationLongitude,
            },
        });
    }
    async getMyRequests(passengerId) {
        return this.prisma.passengerRequest.findMany({
            where: { passengerId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getRequestById(passengerId, requestId) {
        const request = await this.prisma.passengerRequest.findUnique({
            where: {
                id: requestId,
                passengerId,
            },
        });
        if (!request) {
            throw new common_1.NotFoundException('Passenger request not found');
        }
        return request;
    }
    async cancelRequest(passengerId, requestId) {
        const request = await this.prisma.passengerRequest.findUnique({
            where: {
                id: requestId,
                passengerId,
            },
        });
        if (!request) {
            throw new common_1.NotFoundException('Passenger request not found');
        }
        if (request.status !== 'AVAILABLE') {
            throw new common_1.BadRequestException('Only available requests can be cancelled');
        }
        return this.prisma.passengerRequest.update({
            where: { id: requestId, passengerId },
            data: { status: 'CANCELLED' },
        });
    }
};
exports.PassengersService = PassengersService;
exports.PassengersService = PassengersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PassengersService);
//# sourceMappingURL=passengers.service.js.map