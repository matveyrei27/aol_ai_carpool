import { Coordinate, GeoPoint } from "../routing/routing.types";
export interface DriverTrip {
    id: string;
    driverId: string;
    start: Coordinate;
    destination: Coordinate;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: GeoPoint[];
    status: DriverTripStatus;
    createdAt: Date;
}
export type DriverTripStatus = 'AVAILABLE' | 'MATCHED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
