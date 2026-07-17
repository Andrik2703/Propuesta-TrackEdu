import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger';

const router = Router();

// Almacenamiento temporal de alertas
const alerts: any[] = [];

// GET /api/alerts
router.get('/', async (req: Request, res: Response): Promise<any> => {
  try {
    const { limit = 10 } = req.query;
    const paginatedAlerts = alerts.slice(0, Number(limit));

    return res.json({
      status: 'success',
      data: {
        alerts: paginatedAlerts,
        total: alerts.length,
      },
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    logger.error('Error obteniendo alertas:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Error al obtener alertas',
      timestamp: new Date().toISOString(),
    });
  }
});

// POST /api/alerts
router.post('/', async (req: Request, res: Response): Promise<any> => {
  try {
    const { studentId, message, priority } = req.body;

    if (!studentId || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'studentId y message son requeridos',
        timestamp: new Date().toISOString(),
      });
    }

    const newAlert = {
      id: uuidv4(),
      studentId,
      message,
      priority: priority || 'medium',
      status: 'pending',
      createdAt: new Date().toISOString(),
      read: false,
    };

    alerts.push(newAlert);
    logger.info(`Nueva alerta creada para ${studentId}`);

    return res.status(201).json({
      status: 'success',
      data: newAlert,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    logger.error('Error creando alerta:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Error al crear alerta',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;