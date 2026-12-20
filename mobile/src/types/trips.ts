export type TripStatus =
  | 'AVAILABLE'
  | 'MATCHED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type RoutingMode = 'time' | 'distance';

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export type GeoPoint = [longitude: number, latitude: number];

export interface UserSummary {
  id: string;
  name: string;
}

export interface PassengerRequest {
  id: string;
  passengerId: string;
  pickupLatitude: number;
  pickupLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  status: TripStatus;
  driverTripId: string | null;
  createdAt: string;
  updatedAt: string;
  passenger?: UserSummary;
  driverTrip?: DriverTrip | null;
}

export interface DriverTrip {
  id: string;
  driverId: string;
  startLatitude: number;
  startLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  originalDistance: number;
  originalTravelTime: number;
  routeGeometry: GeoPoint[];
  status: TripStatus;
  createdAt: string;
  updatedAt: string;
  driver?: UserSummary;
  passengerRequest?: PassengerRequest | null;
}

export interface CreateTripDto {
  startLatitude: number;
  startLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
}

export interface CreateRequestDto {
  pickupLatitude: number;
  pickupLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
}

export interface Recommendation {
  requestId: string;
  passengerId: string;
  passengerName: string;
  pickup: Coordinate;
  destination: Coordinate;
  candidateDistance: number;
  candidateTravelTime: number;
  addedDistance: number;
  addedTravelTime: number;
  candidateGeometry: GeoPoint[];
}

export interface RecommendationsResponse {
  tripId: string;
  sortBy: RoutingMode;
  originalDistance: number;
  originalTravelTime: number;
  originalGeometry: GeoPoint[];
  totalRecommendations: number;
  recommendations: Recommendation[];
}

export interface AcceptPassengerResponse {
  message: string;
  driverTrip: DriverTrip;
  passengerRequest: PassengerRequest;
  combinedDistance: number;
  combinedTravelTime: number;
  addedDistance: number;
  addedTravelTime: number;
}
