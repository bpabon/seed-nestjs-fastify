import { NestFastifyApplication } from '@nestjs/platform-fastify';
import rateLimit from '@fastify/rate-limit';
import { HttpRateLimitAdapter } from './http-rate-limit.interface';

export class FastifyRateLimitAdapter implements HttpRateLimitAdapter {
  constructor(private readonly app: NestFastifyApplication) {}

  async applyRateLimit(): Promise<void> {
    const fastify = this.app.getHttpAdapter().getInstance(); // obtener el fastify real
    await fastify.register(rateLimit, {
      global: true, // se aplica a todas las rutas
      max: 100, // máximo de requests por ventana
      timeWindow: '1 minute', // ventana de tiempo (1 min)
      cache: 10000, // tamaño de la caché interna
      addHeaders: {
        'x-ratelimit-limit': true,
        'x-ratelimit-remaining': true,
        'x-ratelimit-reset': true,
      },
      ban: 0, // 0 = sin ban automático, puedes subirlo si quieres bloquear IPs
    });
  }
}
