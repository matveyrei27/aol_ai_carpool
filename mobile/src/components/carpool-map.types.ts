import { Coordinate, GeoPoint } from '@/types/trips';

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  label: string;
  color: string;
}

export interface MapPolyline {
  id: string;
  coordinates: GeoPoint[];
  color: string;
  width?: number;
  dashed?: boolean;
}

export interface CarpoolMapProps {
  markers: MapMarker[];
  polylines?: MapPolyline[];
  onPressCoordinate?: (coord: Coordinate) => void;
  height?: number;
}
