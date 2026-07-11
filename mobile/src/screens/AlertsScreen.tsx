import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAlertStore } from '../stores/alertStore';

const AlertsScreen: React.FC = () => {
  const { alerts, isLoading, fetchAlerts, createAlert, markAsRead } = useAlertStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [newAlert, setNewAlert] = useState({ studentId: '', message: '', priority: 'medium' as 'high' | 'medium' | 'low' });

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleCreateAlert = async () => {
    if (!newAlert.studentId || !newAlert.message) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    const success = await createAlert(newAlert);
    if (success) {
      setModalVisible(false);
      setNewAlert({ studentId: '', message: '', priority: 'medium' });
      Alert.alert('Éxito', 'Alerta creada correctamente');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#f44336';
      case 'medium': return '#ff9800';
      case 'low': return '#4caf50';
      default: return '#999';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Alta';
      case 'medium': return 'Media';
      case 'low': return 'Baja';
      default: return 'Desconocida';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Alertas</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.alertsList}>
        {alerts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No hay alertas</Text>
          </View>
        ) : (
          alerts.map((alert) => (
            <TouchableOpacity key={alert.id} style={[styles.alertItem, !alert.read && styles.alertItemUnread]} onPress={() => markAsRead(alert.id)}>
              <View style={styles.alertHeader}>
                <View style={styles.alertInfo}>
                  <Text style={styles.alertStudent}>{alert.studentId}</Text>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(alert.priority) }]}>
                    <Text style={styles.priorityText}>{getPriorityLabel(alert.priority)}</Text>
                  </View>
                </View>
                <Text style={styles.alertTime}>{new Date(alert.createdAt).toLocaleDateString()}</Text>
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              {!alert.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Alerta</Text>
            <Text style={styles.modalLabel}>ID del Estudiante</Text>
            <TextInput style={styles.modalInput} placeholder="Ej: STU001" value={newAlert.studentId} onChangeText={(text) => setNewAlert({ ...newAlert, studentId: text })} />
            <Text style={styles.modalLabel}>Mensaje</Text>
            <TextInput style={[styles.modalInput, styles.modalTextArea]} placeholder="Describe la alerta..." value={newAlert.message} onChangeText={(text) => setNewAlert({ ...newAlert, message: text })} multiline numberOfLines={3} />
            <Text style={styles.modalLabel}>Prioridad</Text>
            <View style={styles.priorityButtons}>
              {['high', 'medium', 'low'].map((p) => (
                <TouchableOpacity key={p} style={[styles.priorityButton, newAlert.priority === p && styles.priorityButtonActive]} onPress={() => setNewAlert({ ...newAlert, priority: p as any })}>
                  <Text style={styles.priorityButtonText}>{getPriorityLabel(p)}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCancel]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCreate]} onPress={handleCreateAlert} disabled={isLoading}>
                <Text style={styles.modalButtonText}>Crear</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  addButton: { backgroundColor: '#2196f3', borderRadius: 50, padding: 12 },
  alertsList: { flex: 1 },
  alertItem: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, position: 'relative' },
  alertItemUnread: { borderLeftWidth: 4, borderLeftColor: '#2196f3' },
  alertHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  alertInfo: { flexDirection: 'row', alignItems: 'center' },
  alertStudent: { fontSize: 16, fontWeight: '600', color: '#333', marginRight: 8 },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  priorityText: { color: '#fff', fontSize: 10, fontWeight: '600' },
  alertTime: { fontSize: 12, color: '#999' },
  alertMessage: { fontSize: 14, color: '#555', marginTop: 4 },
  unreadDot: { position: 'absolute', top: 16, right: 16, width: 10, height: 10, borderRadius: 5, backgroundColor: '#2196f3' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 60 },
  emptyText: { fontSize: 16, color: '#999', marginTop: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', borderRadius: 20, padding: 24, width: '90%', maxWidth: 400 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 20, textAlign: 'center' },
  modalLabel: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  modalInput: { backgroundColor: '#f5f5f5', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, marginBottom: 16 },
  modalTextArea: { minHeight: 80, textAlignVertical: 'top' },
  priorityButtons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  priorityButton: { flex: 1, paddingVertical: 10, borderRadius: 8, marginHorizontal: 4, alignItems: 'center', backgroundColor: '#f5f5f5' },
  priorityButtonActive: { borderWidth: 2, borderColor: '#2196f3' },
  priorityButtonText: { fontSize: 14, color: '#666' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalButton: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginHorizontal: 4 },
  modalButtonCancel: { backgroundColor: '#f5f5f5' },
  modalButtonCreate: { backgroundColor: '#2196f3' },
  modalButtonText: { fontSize: 16, fontWeight: '600', color: '#333' },
});

export default AlertsScreen;