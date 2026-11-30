import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
} from '~/lib/api-client';
import * as authService from '~/services/auth.service';
import type {
  LoginCredentials,
  RegisterCredentials,
  UserProfile,
} from '~/types/auth';

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<UserProfile>;
  registerAndLogin: (credentials: RegisterCredentials) => Promise<UserProfile>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<UserProfile | null>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async (): Promise<UserProfile | null> => {
    const hasTokens = Boolean(getAccessToken() || getRefreshToken());
    if (!hasTokens) {
      setUser(null);
      return null;
    }

    try {
      const profile = await authService.getCurrentUser();
      setUser(profile);
      return profile;
    } catch {
      clearAuthTokens();
      setUser(null);
      return null;
    }
  }, []);

useEffect(() => {
    let active = true;

    void refreshProfile().finally(() => {
      if (active) {
        setIsLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [refreshProfile]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<UserProfile> => {
      await authService.login(credentials);
      const profile = await authService.getCurrentUser();
      setUser(profile);
      return profile;
    },
    []
  );

  const registerAndLogin = useCallback(
    async (credentials: RegisterCredentials): Promise<UserProfile> => {
      await authService.register(credentials);
      return login(credentials);
    },
    [login]
  );

  const logout = useCallback(async (): Promise<void> => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isAdmin: user?.role === 'admin',
      isLoading,
      login,
      registerAndLogin,
      logout,
      refreshProfile,
    }),
    [user, isLoading, login, registerAndLogin, logout, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};