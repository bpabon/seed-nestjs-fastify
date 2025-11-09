import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { AppModule } from './app.module';
import { setupSwagger } from './infrastructure/swagger/swagger.setup';
import { LoggerService } from './shared/logger/logger.service';
import { envs } from './config';
import { GlobalExceptionFilter } from './shared/errors/filters/global-exception.filter';
import { FastifyHelmetAdapter } from './shared/adapters/fastify-helmet.adapter';
import { FastifyCompressionAdapter } from './shared/adapters/fastify-compression.adapter';
import { FastifyRateLimitAdapter } from './shared/adapters/fastify-rate-limit.adapter';
import { FastifyCorsAdapter } from './shared/adapters/fastify-cors.adapter';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

export async function bootstrap() {
  // La app es NestFastifyApplication
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ trustProxy: true }),
  );
  // === CONFIGURACIONES HTTP ===
  // Prefijo global
  app.setGlobalPrefix('api');

  // Logger global
  const logger = app.get(LoggerService);
  app.useLogger(logger);

  // Filtro global de excepciones
  app.useGlobalFilters(new GlobalExceptionFilter(logger));

  // Versionamiento
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Pipes globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  // === Seguridad ===
  await new FastifyHelmetAdapter(app).applySecurity();

  // === Rate Limit ===
  await new FastifyRateLimitAdapter(app).applyRateLimit();

  // === Compresión ===
  await new FastifyCompressionAdapter(app).applyCompression();

  // === CORS ===
  await new FastifyCorsAdapter(app).applyCors();

  // === Swagger ===
  setupSwagger(app);
  // === CONFIGURACIÓN MICRO SERVICIOS ===
  app.connectMicroservice<MicroserviceOptions>(
    {
      transport: Transport.NATS,
      options: {
        servers: [envs.nats_url], // ej: 'nats://nats:4222'
        queue: envs.nats_queue_group,
      },
    },
    {
      inheritAppConfig: true,
    },
  );
  // === INICIO DE LA APP ===
  // Iniciar microservices
  await app.startAllMicroservices();
  // Iniciar servidor http
  await app.listen({ port: envs.port, host: '0.0.0.0' });

  logger.log(
    `🚀 Fastify app listening on http://localhost:${envs.port}`,
    'Bootstrap',
  );
}
