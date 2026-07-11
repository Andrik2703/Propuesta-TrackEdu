import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { Ionicons } from '@expo/vector-icons';

const DashboardScreen: React.FC = () => {
  const { user, logout } = useAuthStore();

  const stats = [
    { label: 'Presentes Hoy', value: 18, icon: 'checkmark-circle', color: '#4caf50' },
    { label: 'Ausentes', value: 5, icon: 'close-circle', color: '#f44336' },
    { label: 'Tardes', value: 3, icon: 'time', color: '#ff9800' },
    { label: 'Total', value: 26, icon: 'people', color: '#2196f3' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>¡Bienvenido, {user?.name || 'Usuario'}!</Text>
        <Text style={styles.subtitle}>Panel de Control</Text>
      </View>
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <Ionicons name={stat.icon as any} size={28} color={stat.color} />
            <Text style={[styles.statNumber, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { marginBottom: 24 },
  welcome: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 4 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, width: '48%', marginBottom: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  statNumber: { fontSize: 28, fontWeight: 'bold', marginTop: 4 },
  statLabel: { fontSize: 14, color: '#666', marginTop: 4 },
  logoutButton: { backgroundColor: '#f44336', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 8 },
  logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default DashboardScreen;