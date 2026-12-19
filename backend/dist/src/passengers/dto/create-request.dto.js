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
exports.CreateRequestDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateRequestDto {
    pickupLatitude;
    pickupLongitude;
    destinationLatitude;
    destinationLongitude;
}
exports.CreateRequestDto = CreateRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: -6.2,
        description: 'Passenger pickup latitude',
    }),
    (0, class_validator_1.IsLatitude)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "pickupLatitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 106.816666,
        description: 'Passenger pickup longitude',
    }),
    (0, class_validator_1.IsLongitude)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "pickupLongitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: -6.17511,
        description: 'Passenger destination latitude',
    }),
    (0, class_validator_1.IsLatitude)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "destinationLatitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 106.827153,
        description: 'Passenger destination longitude',
    }),
    (0, class_validator_1.IsLongitude)(),
    __metadata("design:type", Number)
], CreateRequestDto.prototype, "destinationLongitude", void 0);
//# sourceMappingURL=create-request.dto.js.map