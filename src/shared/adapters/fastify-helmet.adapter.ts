import { NestFastifyApplication } from '@nestjs/platform-fastify';
import helmet from '@fastify/helmet';
import { HttpSecurityAdapter } from './http-security.interface';

export class FastifyHelmetAdapter implements HttpSecurityAdapter {
  constructor(private readonly app: NestFastifyApplication) {}

  async applySecurity(): Promise<void> {
    const fastify = this.app.getHttpAdapter().getInstance();
    await fastify.register(helmet, {
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"], // Solo permite recursos del mismo dominio
          scriptSrc: ["'self'", "'unsafe-inline'"], // ajusta según tu frontend
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:'],
          connectSrc: ["'self'"],
        },
      },
      crossOriginEmbedderPolicy: true,
      crossOriginResourcePolicy: { policy: 'same-origin' },
      referrerPolicy: { policy: 'no-referrer' },
      hidePoweredBy: true,
      frameguard: { action: 'deny' },
      xssFilter: true,
      noSniff: true,
      permittedCrossDomainPolicies: { permittedPolicies: 'none' },
    });
  }
}
