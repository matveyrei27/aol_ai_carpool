import { Coordinate, TripStatus } from '@/types/trips';

// Default center around Tangerang / Alam Sutera / BINUS area
export const DEFAULT_MAP_CENTER: Coordinate = {
  latitude: -6.22,
  longitude: 106.65,
};

export const formatDistance = (meters: number): string => {
  if (!Number.isFinite(meters)) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(2)} km`;
};

export const formatDuration = (seconds: number): string => {
  if (!Number.isFinite(seconds)) return '—';
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hours}h ${remMins}m` : `${hours}h`;
};

export const formatSignedDistance = (meters: number): string => {
  const prefix = meters >= 0 ? '+' : '';
  return `${prefix}${formatDistance(meters)}`;
};

export const formatSignedDuration = (seconds: number): string => {
  const prefix = seconds >= 0 ? '+' : '';
  return `${prefix}${formatDuration(seconds)}`;
};

export const formatCoord = (coord: Coordinate): string =>
  `${coord.latitude.toFixed(5)}, ${coord.longitude.toFixed(5)}`;

export const STATUS_COLORS: Record<
  TripStatus,
  { bg: string; text: string; label: string }
> = {
  AVAILABLE: { bg: '#DBEAFE', text: '#1D4ED8', label: 'Available' },
  MATCHED: { bg: '#FEF3C7', text: '#B45309', label: 'Matched' },
  IN_PROGRESS: { bg: '#DCFCE7', text: '#15803D', label: 'In Progress' },
  COMPLETED: { bg: '#E2E8F0', text: '#334155', label: 'Completed' },
  CANCELLED: { bg: '#FEE2E2', text: '#B91C1C', label: 'Cancelled' },
};
