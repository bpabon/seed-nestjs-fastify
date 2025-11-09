import { NestFastifyApplication } from '@nestjs/platform-fastify';
import compress from '@fastify/compress';
import { HttpCompressionAdapter } from './http-compression.interface';
import { constants } from 'zlib';

export class FastifyCompressionAdapter implements HttpCompressionAdapter {
  constructor(private readonly app: NestFastifyApplication) {}

  async applyCompression(): Promise<void> {
    const fastify = this.app.getHttpAdapter().getInstance();
    await fastify.register(compress, {
      global: true, // Aplica a todas las rutas
      encodings: ['gzip', 'deflate', 'br'], // Brotli incluido si el cliente lo soporta
      brotliOptions: {
        params: {
          [constants.BROTLI_PARAM_QUALITY]: 4, // Compresión media
        },
      },
      threshold: 1024, // Solo comprime si el cuerpo supera 1KB
    });
  }
}
