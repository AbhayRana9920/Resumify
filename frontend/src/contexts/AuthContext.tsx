import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, userAPI, User } from '@/lib/api';
import { toast } from '@/hooks/use-toast';


interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUser = async () => {
    try {
      const userData = await userAPI.getMe();
      setUser(userData);
    } catch (error) {
      localStorage.removeItem('jwt_token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const { token } = await authAPI.login(email, password);
      
      localStorage.setItem('jwt_token', token);
      await loadUser();
 
      toast({
        title: 'Welcome back!',
        description: 'You have successfully logged in.',
      });
    } catch (error: any) {
      toast({
        title: 'Login failed',
        description: error.response?.data?.message || 'Invalid credentials',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const register = async (email: string, password: string, name?: string) => {
    try {
      const userData = await authAPI.register(email, password, name);
      setUser(userData);
    
      toast({
        title: 'Account created!',
        description: 'Welcome to CVBuilder.',
      });
    } catch (error: any) {
      toast({
        title: 'Registration failed',
        description: error.response?.data?.message || 'Could not create account',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('jwt_token');
    setUser(null);
    toast({
      title: 'Logged out',
      description: 'You have been logged out successfully.',
    });
  };

  const updateUser = async (data: Partial<User>) => {
  try {
    const updatedUser = await userAPI.updateMe(data);

    // Only update if something actually changed
    setUser((prev) => {
      if (!prev) return updatedUser;
      // prevent unnecessary re-render loops
      if (JSON.stringify(prev.cvData) === JSON.stringify(updatedUser.cvData)) {
        return prev; // nothing changed
      }
      return { ...prev, ...updatedUser };
    });
  } catch (err) {
    console.error("Failed to update user", err);
  }
};

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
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
