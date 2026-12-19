"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.haversine = haversine;
exports.heuristic = heuristic;
function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (degree) => degree * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function heuristic(current, destination, mode) {
    const straightDistance = haversine(current.latitude, current.longitude, destination.latitude, destination.longitude);
    if (mode === "distance") {
        return straightDistance;
    }
    const maxSpeed = 60 / 3.6;
    return straightDistance / maxSpeed;
}
//# sourceMappingURL=helperfunction.js.map