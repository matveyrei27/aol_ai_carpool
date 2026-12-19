"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const routing_module_1 = require("./routing/routing.module");
const drivers_module_1 = require("./drivers/drivers.module");
const passengers_module_1 = require("./passengers/passengers.module");
const matching_module_1 = require("./matching/matching.module");
const prisma_module_1 = require("./prisma/prisma.module");
const drivers_service_1 = require("./drivers/drivers.service");
const users_module_1 = require("./users/users.module");
const drivers_controller_1 = require("./drivers/drivers.controller");
const config_1 = require("@nestjs/config");
const auth_module_1 = require("./auth/auth.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            routing_module_1.RoutingModule,
            drivers_module_1.DriversModule,
            passengers_module_1.PassengersModule,
            matching_module_1.MatchingModule,
            prisma_module_1.PrismaModule,
            users_module_1.UsersModule,
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            auth_module_1.AuthModule,
        ],
        controllers: [app_controller_1.AppController, drivers_controller_1.DriversController],
        providers: [app_service_1.AppService, drivers_service_1.DriversService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map