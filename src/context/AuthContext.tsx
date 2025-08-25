
import React, { createContext, useState, useContext, useEffect } from 'react';

// Define user roles
export type UserRole = 'homeowner' | 'tenant' | 'board' | 'guest';

// Define user interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  unitIds?: string[];
}

// Define auth context shape
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo purposes
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'owner@example.com',
    role: 'homeowner',
    unitIds: ['101', '102']
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'tenant@example.com',
    role: 'tenant',
    unitIds: ['103']
  },
  {
    id: '3',
    name: 'Michael Wong',
    email: 'board@example.com',
    role: 'board',
    unitIds: ['104']
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Check for saved session on first load
  useEffect(() => {
    const savedUser = localStorage.getItem('hoa_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // Login function - will be replaced with actual auth in future
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication logic - find user by email
      const foundUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (foundUser && password === 'password') { // Simple password check for demo
        setUser(foundUser);
        localStorage.setItem('hoa_user', JSON.stringify(foundUser));
        return true;
      } else {
        setError('Invalid email or password');
        return false;
      }
    } catch (err) {
      setError('An error occurred during login');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('hoa_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
