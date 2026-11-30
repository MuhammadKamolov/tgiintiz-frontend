export type UserRole = 'client' | 'admin';

export interface UserProfile {
  id: number;
  email: string;
  roleId: number;
  role: UserRole;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}