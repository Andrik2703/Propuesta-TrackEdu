import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import dotenv from 'dotenv';
import { config } from './config';
import { logger } from './utils/logger';

// Importar rutas
import attendanceRoutes from './routes/attendance';
import alertsRoutes from './routes/alerts';
import authRoutes from './routes/auth';

dotenv.config();

const app = express();
const PORT = config.port || 5000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/alerts', alertsRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    service: 'TrackEdu API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Ruta raíz
app.get('/', (_req, res) => {
  res.json({
    message: '🚀 TrackEdu API',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      attendance: '/api/attendance',
      alerts: '/api/alerts'
    }
  });
});

// Manejador de errores
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error(err.message);
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
    timestamp: new Date().toISOString()
  });
});

// Manejador para rutas no encontradas (404)
app.use((_req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  logger.info(`🚀 TrackEdu API corriendo en http://localhost:${PORT}`);
  logger.info(`📊 Health check: http://localhost:${PORT}/health`);
});

export { app };