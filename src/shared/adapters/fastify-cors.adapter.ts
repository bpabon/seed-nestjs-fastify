import { NestFastifyApplication } from '@nestjs/platform-fastify';
import fastifyCors from '@fastify/cors';
import { RouteNotAuthorizedError } from '../errors/specific/route-not-authorized.error';
import { envs } from '../../config/index';

export class FastifyCorsAdapter {
  constructor(private readonly app: NestFastifyApplication) {}

  async applyCors() {
    const fastify = this.app.getHttpAdapter().getInstance();
    await fastify.register(fastifyCors, {
      origin: (origin, cb) => {
        if (!origin || envs.whitelist.includes(origin)) {
          cb(null, true);
        } else {
          cb(new RouteNotAuthorizedError(origin), false);
        }
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    });
  }
}
