import { create } from 'zustand';

interface Alert {
  id: string;
  studentId: string;
  type: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  status: string;
  createdAt: string;
  read: boolean;
}

interface AlertState {
  alerts: Alert[];
  isLoading: boolean;
  error: string | null;
  fetchAlerts: () => Promise<void>;
  createAlert: (data: { studentId: string; message: string; priority: string }) => Promise<boolean>;
  markAsRead: (id: string) => Promise<void>;
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [],
  isLoading: false,
  error: null,

  fetchAlerts: async () => {
    set({ isLoading: true });
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockAlerts: Alert[] = [
        {
          id: '1',
          studentId: 'STU002',
          type: 'absence',
          message: 'Estudiante ausente sin justificación',
          priority: 'high',
          status: 'pending',
          createdAt: new Date().toISOString(),
          read: false,
        },
        {
          id: '2',
          studentId: 'STU003',
          type: 'tardiness',
          message: 'Estudiante llegó tarde a clase',
          priority: 'medium',
          status: 'pending',
          createdAt: new Date().toISOString(),
          read: false,
        },
      ];
      
      set({
        alerts: mockAlerts,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  createAlert: async (data) => {
    set({ isLoading: true, error: null });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const newAlert: Alert = {
        id: Date.now().toString(),
        ...data,
        type: 'general',
        status: 'pending',
        createdAt: new Date().toISOString(),
        read: false,
      };
      
      set((state) => ({
        alerts: [newAlert, ...state.alerts],
        isLoading: false,
      }));
      
      return true;
    } catch (error) {
      set({
        isLoading: false,
        error: 'Error al crear alerta',
      });
      return false;
    }
  },

  markAsRead: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      set((state) => ({
        alerts: state.alerts.map((alert) =>
          alert.id === id ? { ...alert, read: true, status: 'read' } : alert
        ),
      }));
    } catch (error) {
      console.error('Error marking alert as read:', error);
    }
  },
}));