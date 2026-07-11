@echo off
echo Creando pantallas de TrackEdu...

:: ============================================
:: LOGIN SCREEN
:: ============================================
(
echo import React, { useState } from 'react';
echo import {
echo   View,
echo   Text,
echo   TextInput,
echo   TouchableOpacity,
echo   StyleSheet,
echo   KeyboardAvoidingView,
echo   Platform,
echo   Alert,
echo   ActivityIndicator,
echo } from 'react-native';
echo import { useNavigation } from '@react-navigation/native';
echo import { NativeStackNavigationProp } from '@react-navigation/native-stack';
echo import { RootStackParamList } from '../navigation/AppNavigator';
echo import { useAuthStore } from '../stores/authStore';
echo 
echo type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;
echo 
echo const LoginScreen: React.FC = () => {
echo   const navigation = useNavigation<LoginScreenNavigationProp>();
echo   const { login, isLoading, error } = useAuthStore();
echo   const [email, setEmail] = useState('teacher@trackedu.com');
echo   const [password, setPassword] = useState('123456');
echo 
echo   const handleLogin = async () => {
echo     if (!email || !password) {
echo       Alert.alert('Error', 'Por favor ingresa email y contraseña');
echo       return;
echo     }
echo     try {
echo       const success = await login(email, password);
echo       if (success) {
echo         navigation.replace('Main');
echo       } else {
echo         Alert.alert('Error', error || 'Credenciales inválidas');
echo       }
echo     } catch (error) {
echo       Alert.alert('Error', 'Ocurrió un error al iniciar sesión');
echo     }
echo   };
echo 
echo   return (
echo     <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
echo       <View style={styles.content}>
echo         <View style={styles.header}>
echo           <Text style={styles.title}>TrackEdu</Text>
echo           <Text style={styles.subtitle}>Sistema de Asistencia Escolar</Text>
echo         </View>
echo         <View style={styles.form}>
echo           <View style={styles.inputContainer}>
echo             <Text style={styles.label}>Email</Text>
echo             <TextInput style={styles.input} placeholder="ejemplo@correo.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
echo           </View>
echo           <View style={styles.inputContainer}>
echo             <Text style={styles.label}>Contraseña</Text>
echo             <TextInput style={styles.input} placeholder="••••••••" value={password} onChangeText={setPassword} secureTextEntry />
echo           </View>
echo           <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={isLoading}>
echo             {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginButtonText}>Iniciar Sesión</Text>}
echo           </TouchableOpacity>
echo         </View>
echo         <View style={styles.footer}>
echo           <Text style={styles.footerText}>Versión 1.0.0</Text>
echo         </View>
echo       </View>
echo     </KeyboardAvoidingView>
echo   );
echo };
echo 
echo const styles = StyleSheet.create({
echo   container: { flex: 1, backgroundColor: '#f5f5f5' },
echo   content: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
echo   header: { marginBottom: 40, alignItems: 'center' },
echo   title: { fontSize: 42, fontWeight: 'bold', color: '#2196f3', marginBottom: 8 },
echo   subtitle: { fontSize: 16, color: '#666' },
echo   form: { backgroundColor: '#fff', borderRadius: 12, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
echo   inputContainer: { marginBottom: 20 },
echo   label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
echo   input: { backgroundColor: '#f5f5f5', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, borderWidth: 1, borderColor: '#e0e0e0' },
echo   loginButton: { backgroundColor: '#2196f3', borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 10 },
echo   loginButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
echo   footer: { marginTop: 30, alignItems: 'center' },
echo   footerText: { color: '#999', fontSize: 12 },
echo });
echo 
echo export default LoginScreen;
) > src\screens\LoginScreen.tsx
echo ✅ LoginScreen.tsx creado

:: ============================================
:: DASHBOARD SCREEN
:: ============================================
(
echo import React from 'react';
echo import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
echo import { useAuthStore } from '../stores/authStore';
echo import { Ionicons } from '@expo/vector-icons';
echo 
echo const DashboardScreen: React.FC = () => {
echo   const { user, logout } = useAuthStore();
echo   const stats = [
echo     { label: 'Presentes Hoy', value: 18, icon: 'checkmark-circle', color: '#4caf50' },
echo     { label: 'Ausentes', value: 5, icon: 'close-circle', color: '#f44336' },
echo     { label: 'Tardes', value: 3, icon: 'time', color: '#ff9800' },
echo     { label: 'Total', value: 26, icon: 'people', color: '#2196f3' },
echo   ];
echo 
echo   return (
echo     <ScrollView style={styles.container}>
echo       <View style={styles.header}>
echo         <Text style={styles.welcome}>¡Bienvenido, {user?.name || 'Usuario'}!</Text>
echo         <Text style={styles.subtitle}>Panel de Control</Text>
echo       </View>
echo       <View style={styles.statsGrid}>
echo         {stats.map((stat, index) => (
echo           <View key={index} style={styles.statCard}>
echo             <Ionicons name={stat.icon as any} size={28} color={stat.color} />
echo             <Text style={[styles.statNumber, { color: stat.color }]}>{stat.value}</Text>
echo             <Text style={styles.statLabel}>{stat.label}</Text>
echo           </View>
echo         ))}
echo       </View>
echo       <TouchableOpacity style={styles.logoutButton} onPress={logout}>
echo         <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
echo       </TouchableOpacity>
echo     </ScrollView>
echo   );
echo };
echo 
echo const styles = StyleSheet.create({
echo   container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
echo   header: { marginBottom: 24 },
echo   welcome: { fontSize: 24, fontWeight: 'bold', color: '#333' },
echo   subtitle: { fontSize: 16, color: '#666', marginTop: 4 },
echo   statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
echo   statCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, width: '48%', marginBottom: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
echo   statNumber: { fontSize: 28, fontWeight: 'bold', marginTop: 4 },
echo   statLabel: { fontSize: 14, color: '#666', marginTop: 4 },
echo   logoutButton: { backgroundColor: '#f44336', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 8 },
echo   logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
echo });
echo 
echo export default DashboardScreen;
) > src\screens\DashboardScreen.tsx
echo ✅ DashboardScreen.tsx creado

:: ============================================
echo ¡Todas las pantallas creadas exitosamente!
echo Ahora ejecuta: npx expo start -c --lan
pause