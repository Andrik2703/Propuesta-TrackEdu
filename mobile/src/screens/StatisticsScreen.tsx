import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const StatisticsScreen: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const stats = {
    total: 120,
    present: 95,
    absent: 15,
    late: 10,
    attendanceRate: 79,
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Estadísticas</Text>

      <View style={styles.periodSelector}>
        {['day', 'week', 'month'].map((period) => (
          <TouchableOpacity
            key={period}
            style={[styles.periodButton, selectedPeriod === period && styles.periodButtonActive]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text style={[styles.periodButtonText, selectedPeriod === period && styles.periodButtonTextActive]}>
              {period === 'day' ? 'Hoy' : period === 'week' ? 'Semana' : 'Mes'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryTitle}>Resumen General</Text>
          <Text style={styles.summaryPeriod}>Última semana</Text>
        </View>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, styles.statPresent]}>{stats.present}</Text>
            <Text style={styles.statLabel}>Presentes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, styles.statAbsent]}>{stats.absent}</Text>
            <Text style={styles.statLabel}>Ausentes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, styles.statLate]}>{stats.late}</Text>
            <Text style={styles.statLabel}>Tardes</Text>
          </View>
        </View>
        <View style={styles.rateContainer}>
          <Text style={styles.rateLabel}>Tasa de Asistencia</Text>
          <View style={styles.rateBar}>
            <View style={[styles.rateFill, { width: `${stats.attendanceRate}%` }]} />
          </View>
          <Text style={styles.rateValue}>{stats.attendanceRate}%</Text>
        </View>
      </View>

      <View style={styles.quickStats}>
        <Text style={styles.quickStatsTitle}>Estadísticas Rápidas</Text>
        <View style={styles.quickStatsGrid}>
          <View style={styles.quickStatItem}>
            <Ionicons name="trending-up" size={24} color="#4caf50" />
            <Text style={styles.quickStatValue}>+5%</Text>
            <Text style={styles.quickStatLabel}>vs semana pasada</Text>
          </View>
          <View style={styles.quickStatItem}>
            <Ionicons name="calendar" size={24} color="#2196f3" />
            <Text style={styles.quickStatValue}>18</Text>
            <Text style={styles.quickStatLabel}>días de clase</Text>
          </View>
          <View style={styles.quickStatItem}>
            <Ionicons name="people" size={24} color="#ff9800" />
            <Text style={styles.quickStatValue}>32</Text>
            <Text style={styles.quickStatLabel}>estudiantes activos</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  periodSelector: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 4, marginBottom: 16 },
  periodButton: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  periodButtonActive: { backgroundColor: '#2196f3' },
  periodButtonText: { fontSize: 14, color: '#666' },
  periodButtonTextActive: { color: '#fff', fontWeight: '600' },
  summaryCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  summaryTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  summaryPeriod: { fontSize: 12, color: '#999' },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  statPresent: { color: '#4caf50' },
  statAbsent: { color: '#f44336' },
  statLate: { color: '#ff9800' },
  statLabel: { fontSize: 12, color: '#666', marginTop: 4 },
  rateContainer: { borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 16 },
  rateLabel: { fontSize: 14, color: '#666', marginBottom: 8 },
  rateBar: { height: 8, backgroundColor: '#f0f0f0', borderRadius: 4, overflow: 'hidden' },
  rateFill: { height: '100%', backgroundColor: '#4caf50', borderRadius: 4 },
  rateValue: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 4, textAlign: 'right' },
  quickStats: { backgroundColor: '#fff', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, marginBottom: 20 },
  quickStatsTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 12 },
  quickStatsGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  quickStatItem: { alignItems: 'center' },
  quickStatValue: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 4 },
  quickStatLabel: { fontSize: 12, color: '#999', marginTop: 2 },
});

export default StatisticsScreen;