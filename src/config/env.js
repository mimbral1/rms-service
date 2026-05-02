import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const booleanFromEnv = z.preprocess(value => {
  if (typeof value === 'string') {
    return ['true', '1', 'yes'].includes(value.toLowerCase());
  }

  return value;
}, z.boolean());

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3114),

  DATABASE_URL: z.string().min(1),

  KAFKA_BROKERS: z.string().default('localhost:9092'),
  KAFKA_CLIENT_ID: z.string().default('rms-service'),
  KAFKA_GROUP_ID: z.string().default('rms-service-group'),
  ENABLE_KAFKA_CONSUMERS: booleanFromEnv.default(false),
  ENABLE_OUTBOX_PUBLISHER: booleanFromEnv.default(false),

  OMS_SERVICE_URL: z.string().url(),
  CSX_SERVICE_URL: z.string().url(),
  INVENTORY_SERVICE_URL: z.string().url(),
  WMS_SERVICE_URL: z.string().url(),
  TMS_SERVICE_URL: z.string().url(),
  FINANCE_SERVICE_URL: z.string().url(),

  USE_MOCK_CLIENTS: booleanFromEnv.default(true),

  SAP_SERVICE_LAYER_URL: z.string().url(),
  SAP_COMPANY_DB: z.string(),
  SAP_USERNAME: z.string(),
  SAP_PASSWORD: z.string(),

  INTERNAL_API_KEY: z.string().default('local-dev-key')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(parsed.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

export const env = parsed.data;
