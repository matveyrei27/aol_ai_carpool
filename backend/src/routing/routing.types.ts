export interface Coordinate {
  latitude: number;
  longitude: number;
}

export type GeoPoint = [longitude: number, latitude: number]

export interface RouteResult {
  distance: number;
  travelTime: number;
  path: string[];
  geometry: GeoPoint[];
}

export interface RoadNode extends Coordinate{
  id: string;
}

export interface RoadEdge {
    id: string;
    from: string;
    to: string;
    distance: number;
    travelTime: number;
    geometry: GeoPoint[];
}

export interface RoadGraph {
    nodes: RoadNode[];
    edges: RoadEdge[];
}

export function toGeoPoint(coord: Coordinate): GeoPoint {
  return [coord.longitude, coord.latitude];
}

export function toCoordinate(point: GeoPoint): Coordinate {
  return {
    latitude: point[1],
    longitude: point[0]
  };
}