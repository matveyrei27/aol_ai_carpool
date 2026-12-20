import { api } from './client';

import {
  LoginDto,
  LoginResponse,
  RegisterDto,
  RegisterResponse,
  CurrentUser,
} from '@/types/auth';

export const login = async (
  data: LoginDto,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    '/auth/login',
    data,
  );

  return response.data;
};

export const register = async (
  data: RegisterDto,
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    '/users/register',
    data,
  );

  return response.data;
};

export const getCurrentUser = async (): Promise<CurrentUser> => {
  const response = await api.get<CurrentUser>('/users/me');

  return response.data;
};