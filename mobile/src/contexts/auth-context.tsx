import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { login as loginApi, getCurrentUser } from '@/api/auth';
import { AppRole, LoginDto, CurrentUser } from '@/types/auth';

import {
  getToken,
  saveToken,
  removeToken,
} from '@/utils/token-storage';

interface AuthContextType {
  user: CurrentUser | null;
  activeRole: AppRole | null;
  setActiveRole: (role: AppRole | null) => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginDto) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [activeRole, setActiveRole] = useState<AppRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore the session when the application starts.
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await getToken();

        if (!token) {
          return;
        }

        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        await removeToken();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (data: LoginDto) => {
    const response = await loginApi(data);

    await saveToken(response.accessToken);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      await removeToken();
      throw error;
    }
  };

  const logout = async () => {
    await removeToken();
    setActiveRole(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeRole,
        setActiveRole,
        isLoading,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}