import { api } from './client';
import {
  AcceptPassengerResponse,
  RecommendationsResponse,
  RoutingMode,
} from '@/types/trips';

export const getRecommendations = async (
  tripId: string,
  sortBy: RoutingMode = 'time',
): Promise<RecommendationsResponse> => {
  const response = await api.get<RecommendationsResponse>(
    `/matching/trips/${tripId}/recommendations`,
    {
      params: { sortBy },
    },
  );
  return response.data;
};

export const acceptPassenger = async (
  tripId: string,
  requestId: string,
): Promise<AcceptPassengerResponse> => {
  const response = await api.patch<AcceptPassengerResponse>(
    `/matching/trips/${tripId}/accept/${requestId}`,
  );
  return response.data;
};
