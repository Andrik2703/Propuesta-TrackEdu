import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
}

// Simular almacenamiento local para pruebas
let mockUser: User | null = null;
let mockToken: string | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Credenciales de prueba
      if (email === 'teacher@trackedu.com' && password === '123456') {
        const user: User = {
          id: 'USR001',
          email: 'teacher@trackedu.com',
          name: 'Profesor Demo',
          role: 'teacher',
        };
        const token = 'mock-jwt-token-' + Date.now();
        
        mockUser = user;
        mockToken = token;
        
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        
        return true;
      } else {
        set({
          isLoading: false,
          error: 'Credenciales inválidas',
          isAuthenticated: false,
        });
        return false;
      }
    } catch (error) {
      set({
        isLoading: false,
        error: 'Error de conexión',
        isAuthenticated: false,
      });
      return false;
    }
  },

  logout: () => {
    mockUser = null;
    mockToken = null;
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  checkAuth: () => {
    // Verificar si hay sesión guardada
    if (mockUser && mockToken) {
      set({
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
      });
    }
  },

  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
}));