import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { authApiService } from '@/services/login/authapi';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  department: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('hrms_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Error parsing stored user:', err);
        localStorage.removeItem('hrms_user');
      }
    }
  }, []);



  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await authApiService.login({ email, password });
      if (response?.success) {
        const loggedInUser = response?.data?.user;
        if (loggedInUser) {
          setUser(loggedInUser);
          return true;
        }
      }
      return false;
    } catch (err) {
      return false;
    }
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    try {
      const response = await authApiService.register(data);
      if (response?.success) {
        const registeredUser = response?.data?.user;
        if (registeredUser) {
          setUser(registeredUser);
          return true;
        }
      }
      return false;
    } catch (err) {
      return false;
    }
  };

  const logout = () => {
    authApiService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

