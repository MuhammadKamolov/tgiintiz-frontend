import {
  apiFetch,
  clearAuthTokens,
  getRefreshToken,
  setAuthTokens,
} from '~/lib/api-client';
import type {
  AuthTokens,
  LoginCredentials,
  RegisterCredentials,
  UserProfile,
} from '~/types/auth';

interface UserDto {
  id: number;
  email: string;
  role_id: number;
  created_at: string;
}

interface TokenPairDto {
  access_token: string;
  refresh_token: string;
}

const ROLE_ADMIN_ID = 2;

export function mapUserDtoToProfile(dto: UserDto): UserProfile {
  return {
    id: dto.id,
    email: dto.email,
    roleId: dto.role_id,
    role: dto.role_id === ROLE_ADMIN_ID ? 'admin' : 'client',
    createdAt: dto.created_at,
  };
}

export function mapTokenPairDto(dto: TokenPairDto): AuthTokens {
  return {
    accessToken: dto.access_token,
    refreshToken: dto.refresh_token,
  };
}

export async function login(credentials: LoginCredentials): Promise<AuthTokens> {
  const dto = await apiFetch<TokenPairDto>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: credentials.email.trim(),
      password: credentials.password,
    }),
    skipAuthRefresh: true,
  });

  const tokens = mapTokenPairDto(dto);
  setAuthTokens(tokens);
  return tokens;
}

export async function register(
  credentials: RegisterCredentials
): Promise<UserProfile> {
  const dto = await apiFetch<UserDto>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      email: credentials.email.trim(),
      password: credentials.password,
    }),
    skipAuthRefresh: true,
  });

  return mapUserDtoToProfile(dto);
}

export async function getCurrentUser(options?: {
  signal?: AbortSignal;
}): Promise<UserProfile> {
  const dto = await apiFetch<UserDto>('/users/me', {
    signal: options?.signal,
  });

  return mapUserDtoToProfile(dto);
}

export async function logout(): Promise<void> {
  const refreshToken = getRefreshToken();

  try {
    if (refreshToken) {
      await apiFetch<void>('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ refresh_token: refreshToken }),
        skipAuthRefresh: true,
      });
    }
  } finally {
    clearAuthTokens();
  }
}