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
var MatchingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const routing_service_1 = require("../routing/routing.service");
let MatchingService = MatchingService_1 = class MatchingService {
    prisma;
    routingService;
    logger = new common_1.Logger(MatchingService_1.name);
    constructor(prisma, routingService) {
        this.prisma = prisma;
        this.routingService = routingService;
    }
    async getRecommendations(driverId, tripId, sortBy = 'distance') {
        const driverTrip = await this.prisma.driverTrip.findFirst({
            where: {
                id: tripId,
                driverId,
            },
        });
        if (!driverTrip) {
            throw new common_1.NotFoundException('Driver trip not found');
        }
        if (driverTrip.status !== 'AVAILABLE') {
            throw new common_1.BadRequestException('Only available trips can search for passengers');
        }
        const driverStart = {
            latitude: driverTrip.startLatitude,
            longitude: driverTrip.startLongitude,
        };
        const driverDestination = {
            latitude: driverTrip.destinationLatitude,
            longitude: driverTrip.destinationLongitude,
        };
        const originalRoute = await this.routingService.calculateRoute(driverStart, driverDestination, sortBy);
        if (!originalRoute) {
            throw new common_1.UnprocessableEntityException('Unable to calculate the original driver route');
        }
        const passengerRequests = await this.prisma.passengerRequest.findMany({
            where: {
                status: 'AVAILABLE',
                passengerId: {
                    not: driverId,
                },
            },
        });
        const results = await Promise.all(passengerRequests.map(async (request) => {
            try {
                const pickup = {
                    latitude: request.pickupLatitude,
                    longitude: request.pickupLongitude,
                };
                const destination = {
                    latitude: request.destinationLatitude,
                    longitude: request.destinationLongitude,
                };
                const routeToPickup = await this.routingService.calculateRoute(driverStart, pickup, sortBy);
                if (!routeToPickup) {
                    return null;
                }
                const passengerRoute = await this.routingService.calculateRoute(pickup, destination, sortBy);
                if (!passengerRoute) {
                    return null;
                }
                const routeToDestination = await this.routingService.calculateRoute(destination, driverDestination, sortBy);
                if (!routeToDestination) {
                    return null;
                }
                const candidateDistance = routeToPickup.distance +
                    passengerRoute.distance +
                    routeToDestination.distance;
                const candidateTravelTime = routeToPickup.travelTime +
                    passengerRoute.travelTime +
                    routeToDestination.travelTime;
                const addedDistance = candidateDistance - originalRoute.distance;
                const addedTravelTime = candidateTravelTime - originalRoute.travelTime;
                return {
                    requestId: request.id,
                    passengerId: request.passengerId,
                    pickup,
                    destination,
                    candidateDistance,
                    candidateTravelTime,
                    addedDistance,
                    addedTravelTime,
                };
            }
            catch (error) {
                this.logger.warn(`Skipping passenger request ${request.id}: ${error instanceof Error ? error.message : String(error)}`);
                return null;
            }
        }));
        const recommendations = results.filter((recommendation) => recommendation !== null);
        recommendations.sort((a, b) => {
            if (sortBy === 'distance') {
                return a.addedDistance - b.addedDistance;
            }
            return a.addedTravelTime - b.addedTravelTime;
        });
        return {
            tripId,
            sortBy,
            originalDistance: originalRoute.distance,
            originalTravelTime: originalRoute.travelTime,
            totalRecommendations: recommendations.length,
            recommendations,
        };
    }
    async acceptPassenger(driverId, tripId, requestId) {
        return this.prisma.$transaction(async (tx) => {
            const trip = await tx.driverTrip.findFirst({
                where: {
                    id: tripId,
                    driverId,
                },
            });
            if (!trip) {
                throw new common_1.NotFoundException('Driver trip not found');
            }
            if (trip.status !== 'AVAILABLE') {
                throw new common_1.BadRequestException('Driver trip is no longer available');
            }
            const request = await tx.passengerRequest.findUnique({
                where: { id: requestId },
            });
            if (!request) {
                throw new common_1.NotFoundException('Passenger request not found');
            }
            if (request.passengerId === driverId) {
                throw new common_1.BadRequestException('You cannot accept your own passenger request');
            }
            if (request.status !== 'AVAILABLE' || request.driverTripId !== null) {
                throw new common_1.BadRequestException('Passenger request is no longer available');
            }
            const tripUpdate = await tx.driverTrip.updateMany({
                where: {
                    id: tripId,
                    driverId,
                    status: 'AVAILABLE',
                },
                data: {
                    status: 'MATCHED',
                },
            });
            if (tripUpdate.count !== 1) {
                throw new common_1.BadRequestException('Driver trip is no longer available');
            }
            const requestUpdate = await tx.passengerRequest.updateMany({
                where: {
                    id: requestId,
                    status: 'AVAILABLE',
                    driverTripId: null,
                },
                data: {
                    status: 'MATCHED',
                    driverTripId: tripId,
                },
            });
            if (requestUpdate.count !== 1) {
                throw new common_1.BadRequestException('Passenger request is no longer available');
            }
            const updatedTrip = await tx.driverTrip.findUnique({
                where: { id: tripId },
            });
            const updatedRequest = await tx.passengerRequest.findUnique({
                where: { id: requestId },
            });
            return {
                message: 'Passenger successfully accepted',
                driverTrip: updatedTrip,
                passengerRequest: updatedRequest,
            };
        });
    }
};
exports.MatchingService = MatchingService;
exports.MatchingService = MatchingService = MatchingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        routing_service_1.RoutingService])
], MatchingService);
//# sourceMappingURL=matching.service.js.map