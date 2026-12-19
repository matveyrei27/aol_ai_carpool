"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toGeoPoint = toGeoPoint;
exports.toCoordinate = toCoordinate;
function toGeoPoint(coord) {
    return [coord.longitude, coord.latitude];
}
function toCoordinate(point) {
    return {
        latitude: point[1],
        longitude: point[0]
    };
}
//# sourceMappingURL=routing.types.js.map