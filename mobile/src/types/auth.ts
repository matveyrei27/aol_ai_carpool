export type AppRole = 'DRIVER' | 'PASSENGER';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  roles: AppRole[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: AppRole[];
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterResponse {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  roles: {
    role: AppRole;
  }[];
}

export interface CurrentUser extends AuthUser {
  phone: string | null;
  createdAt: string;
  updatedAt: string;
}