import 'dotenv/config';
import { validationSchema } from './validation.schema';

interface EnvVars {
  PORT: number;
  NODE_ENV: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  WHITELIST: string;
  NATS_SERVERS: string;
  NATS_RETRY_ATTEMPTS: number;
  NATS_RETRY_DELAY: number;
  NATS_QUEUE_GROUP: string;
}

const result = validationSchema.validate(process.env);
const error = result.error;

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}
const envVars = result.value as EnvVars;

export const envs = {
  port: envVars.PORT,
  node_env: envVars.NODE_ENV,
  db_host: envVars.DB_HOST,
  db_port: envVars.DB_PORT,
  db_username: envVars.DB_USERNAME,
  db_password: envVars.DB_PASSWORD,
  db_database: envVars.DB_NAME,
  whitelist: envVars.WHITELIST.split(',').map((s) => s.trim()),
  nats_url: envVars.NATS_SERVERS,
  nats_retry_attempts: envVars.NATS_RETRY_ATTEMPTS,
  nats_retry_delay: envVars.NATS_RETRY_DELAY,
  nats_queue_group: envVars.NATS_QUEUE_GROUP,
};
