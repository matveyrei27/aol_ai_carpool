import { api } from './client';
import { CreateTripDto, DriverTrip } from '@/types/trips';

export const createTrip = async (data: CreateTripDto): Promise<DriverTrip> => {
  const response = await api.post<DriverTrip>('/drivers/trips', data);
  return response.data;
};

export const getMyTrips = async (): Promise<DriverTrip[]> => {
  const response = await api.get<DriverTrip[]>('/drivers/trips');
  return response.data;
};

export const getTripById = async (tripId: string): Promise<DriverTrip> => {
  const response = await api.get<DriverTrip>(`/drivers/trips/${tripId}`);
  return response.data;
};

export const cancelTrip = async (tripId: string): Promise<DriverTrip> => {
  const response = await api.patch<DriverTrip>(
    `/drivers/trips/${tripId}/cancel`,
  );
  return response.data;
};

export const startTrip = async (tripId: string): Promise<DriverTrip> => {
  const response = await api.patch<DriverTrip>(
    `/drivers/trips/${tripId}/start`,
  );
  return response.data;
};

export const completeTrip = async (tripId: string): Promise<DriverTrip> => {
  const response = await api.patch<DriverTrip>(
    `/drivers/trips/${tripId}/complete`,
  );
  return response.data;
};
