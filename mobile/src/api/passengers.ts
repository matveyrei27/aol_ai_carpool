import { api } from './client';
import { CreateRequestDto, PassengerRequest } from '@/types/trips';

export const createRequest = async (
  data: CreateRequestDto,
): Promise<PassengerRequest> => {
  const response = await api.post<PassengerRequest>(
    '/passengers/requests',
    data,
  );
  return response.data;
};

export const getMyRequests = async (): Promise<PassengerRequest[]> => {
  const response = await api.get<PassengerRequest[]>('/passengers/requests');
  return response.data;
};

export const getRequestById = async (
  requestId: string,
): Promise<PassengerRequest> => {
  const response = await api.get<PassengerRequest>(
    `/passengers/requests/${requestId}`,
  );
  return response.data;
};

export const cancelRequest = async (
  requestId: string,
): Promise<PassengerRequest> => {
  const response = await api.patch<PassengerRequest>(
    `/passengers/requests/${requestId}/cancel`,
  );
  return response.data;
};
