\# 🎓 TrackEdu - Sistema de Asistencia Escolar



!\[TrackEdu Banner](https://via.placeholder.com/1200x400/2196f3/ffffff?text=TrackEdu)



Sistema integral de gestión de asistencia y alertas escolares desarrollado con \*\*React Native (Expo)\*\* para el frontend y \*\*Node.js con TypeScript\*\* para el backend, aplicando principios de programación funcional.



\## 📱 Características



\- ✅ \*\*Registro de asistencia\*\* con escáner QR y manual

\- 🔔 \*\*Sistema de alertas\*\* en tiempo real

\- 📊 \*\*Estadísticas\*\* y reportes de asistencia

\- 👨‍🏫 \*\*Autenticación\*\* de docentes

\- 🔄 \*\*Sincronización\*\* en tiempo real



\## 🏗️ Arquitectura

TrackEdu/

├── mobile/ # Frontend React Native (Expo)

├── backend/ # Backend Node.js + TypeScript

├── n8n/ # Workflows de automatización

└── docs/ # Documentación





\## 🚀 Tecnologías



\### Frontend

\- React Native (Expo)

\- TypeScript

\- Zustand (Estado)

\- React Navigation

\- Expo Camera \& Location



\### Backend

\- Node.js + Express

\- TypeScript

\- Programación Funcional

\- PostgreSQL + MongoDB

\- n8n (Automatización)



\## 📦 Instalación



\### Backend

```bash

cd backend

npm install

npm run dev



Frontend



cd mobile

npm install

npx expo start



🔐 Credenciales de Prueba

Email: teacher@trackedu.com



Password: 123456



📝 Estado del Proyecto

🚧 En desarrollo activo



📄 Licencia

MIT



👥 Equipo

Andrik2703 - Desarrollador Principal

📱 TrackEdu App
│
├── 🔐 LoginScreen
│   └── Autenticación con email/contraseña
│
├── 🏠 DashboardScreen
│   ├── Resumen diario de asistencia
│   ├── Gráficas rápidas
│   └── Últimas alertas
│
├── ✅ AttendanceScreen
│   ├── Lista de estudiantes
│   ├── Botón "Registrar Asistencia"
│   ├── Escáner QR (check-in rápido)
│   └── Estados: Presente, Ausente, Tarde
│
├── 🔔 AlertsScreen
│   ├── Historial de alertas enviadas
│   ├── Crear nueva alerta (texto + prioridad)
│   └── Marcar como leída
│
└── 📊 StatisticsScreen
    ├── Asistencia por periodo (día/semana/mes)
    ├── Tasa de asistencia
    └── Reportes exportables

mobile/
├── src/
│   ├── screens/           # Pantallas
│   │   ├── LoginScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── AttendanceScreen.tsx
│   │   ├── AlertsScreen.tsx
│   │   └── StatisticsScreen.tsx
│   ├── components/        # Componentes reutilizables
│   ├── navigation/        # Configuración de navegación
│   │   └── AppNavigator.tsx
│   ├── stores/            # Zustand stores
│   │   ├── authStore.ts
│   │   ├── attendanceStore.ts
│   │   └── alertStore.ts
│   ├── services/          # Servicios API
│   │   └── api.ts
│   └── utils/             # Utilidades
├── assets/                # Recursos estáticos
├── App.tsx                # Punto de entrada
├── app.json               # Configuración Expo
└── package.json           # Dependencias

