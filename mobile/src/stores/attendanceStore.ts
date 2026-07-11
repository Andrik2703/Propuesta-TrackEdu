import { create } from 'zustand';

interface AttendanceRecord {
  studentId: string;
  status: 'present' | 'absent' | 'late';
  classId: string;
  method: 'qr_scan' | 'manual' | 'gps';
  timestamp: string;
}

interface AttendanceState {
  records: AttendanceRecord[];
  isLoading: boolean;
  error: string | null;
  registerAttendance: (data: Omit<AttendanceRecord, 'timestamp'>) => Promise<boolean>;
  fetchTodayAttendance: () => Promise<void>;
  clearRecords: () => void;
}

export const useAttendanceStore = create<AttendanceState>((set, get) => ({
  records: [],
  isLoading: false,
  error: null,

  registerAttendance: async (data) => {
    set({ isLoading: true, error: null });
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newRecord: AttendanceRecord = {
        ...data,
        timestamp: new Date().toISOString(),
      };
      
      set((state) => ({
        records: [newRecord, ...state.records],
        isLoading: false,
      }));
      
      return true;
    } catch (error) {
      set({
        isLoading: false,
        error: 'Error al registrar asistencia',
      });
      return false;
    }
  },

  fetchTodayAttendance: async () => {
    set({ isLoading: true });
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Datos de ejemplo
      const mockRecords: AttendanceRecord[] = [
        {
          studentId: 'STU001',
          status: 'present',
          classId: 'CLS001',
          method: 'manual',
          timestamp: new Date().toISOString(),
        },
        {
          studentId: 'STU002',
          status: 'absent',
          classId: 'CLS001',
          method: 'manual',
          timestamp: new Date().toISOString(),
        },
      ];
      
      set({
        records: mockRecords,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  clearRecords: () => set({ records: [] }),
}));