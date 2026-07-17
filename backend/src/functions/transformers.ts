import { AttendanceRecord } from './validators';

// Función pura: Normalizar registro
export const normalizeRecord = (record: any): AttendanceRecord => {
  return {
    studentId: record.studentId.trim().toUpperCase(),
    status: record.status,
    classId: record.classId,
    method: record.method || 'manual',
    notes: record.notes || '',
    latitude: record.latitude,
    longitude: record.longitude,
  };
};

// Función pura: Calcular estadísticas
export const calculateStatistics = (records: AttendanceRecord[]) => {
  const stats = records.reduce(
    (acc, curr) => ({
      total: acc.total + 1,
      present: acc.present + (curr.status === 'present' ? 1 : 0),
      absent: acc.absent + (curr.status === 'absent' ? 1 : 0),
      late: acc.late + (curr.status === 'late' ? 1 : 0),
    }),
    { total: 0, present: 0, absent: 0, late: 0 }
  );

  return {
    ...stats,
    attendanceRate: stats.total > 0
      ? Math.round((stats.present / stats.total) * 100)
      : 0,
  };
};

// Función pura: Generar alertas
export const generateAlerts = (records: AttendanceRecord[]) => {
  return records
    .filter(r => r.status === 'absent' || r.status === 'late')
    .map(r => ({
      id: `alt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      studentId: r.studentId,
      type: r.status === 'absent' ? 'absence' : 'tardiness',
      priority: r.status === 'absent' ? 'high' : 'medium',
      message: `Estudiante ${r.studentId} registró ${r.status}`,
      timestamp: new Date().toISOString(),
    }));
};