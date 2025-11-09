import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().default(3000),
  NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
  DB_HOST: Joi.string().hostname().required(),
  DB_PORT: Joi.number().min(1024).max(65535).required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().min(8).required(),
  DB_NAME: Joi.string().required(),
  WHITELIST: Joi.string().required(),
  NATS_SERVERS: Joi.string().required(),
  NATS_RETRY_ATTEMPTS: Joi.number().min(2).max(100).required(),
  NATS_RETRY_DELAY: Joi.number().min(100).max(1000000).required(),
  NATS_QUEUE_GROUP: Joi.string().required(),
}).unknown(true);
