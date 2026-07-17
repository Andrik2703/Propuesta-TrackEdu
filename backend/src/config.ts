import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL || 'postgresql://trackedu:trackedu123@localhost:5432/trackedu',
  },
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/trackedu',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'trackedu_secret_key_2026',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  n8n: {
    webhookUrl: process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook',
  },
};

export default config;