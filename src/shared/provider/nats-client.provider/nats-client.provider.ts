import {
  ClientProxyFactory,
  Transport,
  ClientProxy,
} from '@nestjs/microservices';
import { envs } from '../../../config';
import { LoggerService } from '../../logger/logger.service';
export const NATS_CLIENT = 'NATS_CLIENT';
export const NatsClientProvider = {
  provide: NATS_CLIENT,
  useFactory: (): ClientProxy => {
    const logger = new LoggerService();
    const servers = [envs.nats_url];
    if (!servers || servers.length === 0) {
      throw new Error(
        '[NatsClientProvider] Variable de entorno `NATS_SERVERS` no definida',
      );
    }
    const options = {
      servers,
      // Opciones de reconexión y reintento
      reconnect: true,
      // retries cuando falla la conexión inicial
      retryAttempts: envs.nats_retry_attempts || 5, 
      retryDelay: envs.nats_retry_delay || 1000,
      // Puedes poner queue groups si es necesario se usa en caso de usar cluster o balanceo de carga
      queue: envs.nats_queue_group,
      // Puedes agregar headers predeterminados si los usas
      // headers: { 'x-app': 'mi-app' },
      // Configuración de apagado ordenado
      // grace: configService.get<number>('NATS_GRACE_PERIOD', 5000),
    };
    logger.log(
      `[NatsClientProvider] Creando cliente NATS con servidores: ${servers.join(
        ', ',
      )}`,
    );
    const client = ClientProxyFactory.create({
      transport: Transport.NATS,
      options,
    });
    // Opcional: para que la app espere a que esté conectada al arrancar
    client
      .connect()
      .then(() => {
        logger.log('[NatsClientProvider] Cliente NATS conectado exitosamente');
      })
      .catch((err) => {
        logger.error(
          '[NatsClientProvider] Error al conectar cliente NATS',
          err,
        );
      });
    // Opcionalmente: monitorear el estado del cliente
    if ('status' in client) {
      client.status.subscribe((status) => {
        logger.debug(
          `[NatsClientProvider] Estado NATS: ${JSON.stringify(status)}`,
        );
      });
    }
    return client;
  },
};
