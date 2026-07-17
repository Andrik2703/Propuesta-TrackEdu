export interface AttendanceRecord {
  studentId: string;
  status: 'present' | 'absent' | 'late';
  classId: string;
  method?: 'qr_scan' | 'manual' | 'gps';
  notes?: string;
  latitude?: number;
  longitude?: number;
}

export interface AttendancePayload {
  transactionId: string;
  timestamp: string;
  teacherId: string;
  classId: string;
  records: AttendanceRecord[];
  metadata?: {
    deviceId: string;
    appVersion: string;
  };
}

// Función pura: Validar payload
export const validatePayload = (payload: any): payload is AttendancePayload => {
  return (
    payload &&
    typeof payload.transactionId === 'string' &&
    typeof payload.teacherId === 'string' &&
    typeof payload.classId === 'string' &&
    Array.isArray(payload.records) &&
    payload.records.every((record: any) =>
      typeof record.studentId === 'string' &&
      ['present', 'absent', 'late'].includes(record.status)
    )
  );
};

// Función pura: Validar estado
export const isValidStatus = (status: string): boolean => {
  return ['present', 'absent', 'late'].includes(status);
};

// Función pura: Validar ID de estudiante
export const isValidStudentId = (id: string): boolean => {
  return /^STU\d{3}$/.test(id);
};