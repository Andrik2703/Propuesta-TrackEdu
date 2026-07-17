import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import {
  validatePayload,
} from '../functions/validators';
import {
  normalizeRecord,
  calculateStatistics,
  generateAlerts
} from '../functions/transformers';
import { logger } from '../utils/logger';

const router = Router();

// POST /api/attendance
router.post('/', async (req: Request, res: Response): Promise<any> => {
  try {
    const payload = req.body;

    // Validar payload
    if (!validatePayload(payload)) {
      return res.status(400).json({
        status: 'error',
        message: 'Payload inválido',
        timestamp: new Date().toISOString(),
      });
    }

    // Normalizar registros (función pura)
    const normalizedRecords = payload.records.map(normalizeRecord);

    // Calcular estadísticas (función pura)
    const statistics = calculateStatistics(normalizedRecords);

    // Generar alertas (función pura)
    const alerts = generateAlerts(normalizedRecords);

    logger.info(`Asistencia procesada: ${normalizedRecords.length} registros`);

    // Respuesta exitosa
    return res.status(200).json({
      status: 'success',
      transactionId: payload.transactionId || uuidv4(),
      processedRecords: normalizedRecords.length,
      alertsGenerated: alerts.length,
      results: normalizedRecords.map((record) => ({
        studentId: record.studentId,
        status: record.status,
        stored: true,
        timestamp: new Date().toISOString(),
      })),
      summary: statistics,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    logger.error('Error en /api/attendance:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Error al procesar asistencia',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;