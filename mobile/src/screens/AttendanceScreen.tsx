import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAttendanceStore } from '../stores/attendanceStore';

const AttendanceScreen: React.FC = () => {
  const { records, isLoading, registerAttendance, fetchTodayAttendance } = useAttendanceStore();
  const [studentId, setStudentId] = useState('');
  const [status, setStatus] = useState<'present' | 'absent' | 'late'>('present');

  useEffect(() => {
    fetchTodayAttendance();
  }, []);

  const handleRegister = async () => {
    if (!studentId) {
      Alert.alert('Error', 'Por favor ingresa el ID del estudiante');
      return;
    }
    const success = await registerAttendance({
      studentId,
      status,
      classId: 'CLS001',
      method: 'manual',
    });
    if (success) {
      setStudentId('');
      Alert.alert('Éxito', 'Asistencia registrada correctamente');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return '#4caf50';
      case 'absent': return '#f44336';
      case 'late': return '#ff9800';
      default: return '#999';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'present': return '✓ Presente';
      case 'absent': return '✗ Ausente';
      case 'late': return '⏰ Tarde';
      default: return status;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Registro de Asistencia</Text>
        <Text style={styles.subtitle}>Clase: MAT-101</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>ID del Estudiante</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Ej: STU001"
            value={studentId}
            onChangeText={setStudentId}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.scanButton}>
            <Ionicons name="qr-code" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Estado</Text>
        <View style={styles.statusButtons}>
          {['present', 'absent', 'late'].map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.statusButton,
                status === s && styles.statusButtonActive,
                { backgroundColor: status === s ? getStatusColor(s) : '#f5f5f5' },
              ]}
              onPress={() => setStatus(s as any)}
            >
              <Text style={[styles.statusButtonText, status === s && { color: '#fff' }]}>
                {s === 'present' ? 'Presente' : s === 'absent' ? 'Ausente' : 'Tarde'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={isLoading}>
        {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.registerButtonText}>Registrar Asistencia</Text>}
      </TouchableOpacity>

      <View style={styles.recentContainer}>
        <Text style={styles.recentTitle}>Registros Recientes</Text>
        <ScrollView style={styles.recentList}>
          {records.length === 0 ? (
            <Text style={styles.emptyText}>No hay registros hoy</Text>
          ) : (
            records.slice(0, 5).map((record, index) => (
              <View key={index} style={styles.recordItem}>
                <Text style={styles.recordStudent}>{record.studentId}</Text>
                <Text style={[styles.recordStatus, { color: getStatusColor(record.status) }]}>
                  {getStatusLabel(record.status)}
                </Text>
                <Text style={styles.recordTime}>
                  {new Date(record.timestamp).toLocaleTimeString()}
                </Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f5f5f5', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, marginRight: 12 },
  scanButton: { backgroundColor: '#2196f3', borderRadius: 8, padding: 12 },
  statusButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  statusButton: { flex: 1, paddingVertical: 10, borderRadius: 8, marginHorizontal: 4, alignItems: 'center' },
  statusButtonActive: { borderWidth: 2, borderColor: '#2196f3' },
  statusButtonText: { fontSize: 14, color: '#666' },
  registerButton: { backgroundColor: '#4caf50', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  registerButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  recentContainer: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  recentTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 12 },
  recentList: { flex: 1 },
  recordItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  recordStudent: { fontSize: 16, fontWeight: '500', color: '#333' },
  recordStatus: { fontSize: 14, fontWeight: '500' },
  recordTime: { fontSize: 12, color: '#999' },
  emptyText: { textAlign: 'center', color: '#999', paddingVertical: 20 },
});

export default AttendanceScreen;