import { Router, Request, Response } from 'express';
import { logger } from '../utils/logger';

const router = Router();

// Usuarios de prueba
const users = [
  {
    id: 'USR001',
    email: 'teacher@trackedu.com',
    password: '123456',
    name: 'Profesor Demo',
    role: 'teacher',
  }
];

// POST /api/auth/login - SIN JWT (modo desarrollo)
router.post('/login', async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email y password son requeridos',
        timestamp: new Date().toISOString(),
      });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas',
        timestamp: new Date().toISOString(),
      });
    }

    if (password !== user.password) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas',
        timestamp: new Date().toISOString(),
      });
    }

    logger.info(`✅ Usuario ${user.email} inició sesión`);

    return res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      message: 'Login exitoso (sin JWT - modo desarrollo)',
      timestamp: new Date().toISOString(),
    });

  } catch (error: any) {
    logger.error('❌ Error en login:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Error al iniciar sesión',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router;