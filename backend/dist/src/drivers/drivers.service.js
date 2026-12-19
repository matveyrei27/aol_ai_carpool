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
exports.DriversService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const routing_service_1 = require("../routing/routing.service");
let DriversService = class DriversService {
    prisma;
    routingService;
    constructor(prisma, routingService) {
        this.prisma = prisma;
        this.routingService = routingService;
    }
    async createTrip(driverId, dto) {
        const route = await this.routingService.calculateRoute({
            latitude: dto.startLatitude,
            longitude: dto.startLongitude,
        }, {
            latitude: dto.destinationLatitude,
            longitude: dto.destinationLongitude,
        }, 'distance');
        if (!route) {
            throw new common_1.BadRequestException('Unable to calculate driver route');
        }
        return this.prisma.driverTrip.create({
            data: {
                driverId,
                startLatitude: dto.startLatitude,
                startLongitude: dto.startLongitude,
                destinationLatitude: dto.destinationLatitude,
                destinationLongitude: dto.destinationLongitude,
                originalDistance: route.distance,
                originalTravelTime: route.travelTime,
                routeGeometry: route.geometry,
            },
        });
    }
    async getMyTrips(driverId) {
        return this.prisma.driverTrip.findMany({
            where: {
                driverId,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async getTripById(driverId, tripId) {
        const trip = await this.prisma.driverTrip.findUnique({
            where: {
                id: tripId,
                driverId,
            },
        });
        if (!trip) {
            throw new common_1.NotFoundException('Trip not found');
        }
        return trip;
    }
    async cancelTrip(driverId, tripId) {
        const trip = await this.prisma.driverTrip.findUnique({
            where: {
                id: tripId,
                driverId,
            },
        });
        if (!trip) {
            throw new common_1.NotFoundException('Trip not found');
        }
        if (trip.status !== 'AVAILABLE') {
            throw new common_1.BadRequestException('Only available trips can be cancelled');
        }
        return this.prisma.driverTrip.update({
            where: {
                id: tripId,
            },
            data: {
                status: 'CANCELLED',
            },
        });
    }
};
exports.DriversService = DriversService;
exports.DriversService = DriversService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        routing_service_1.RoutingService])
], DriversService);
//# sourceMappingURL=drivers.service.js.map