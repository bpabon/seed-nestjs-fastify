import { RpcException } from '@nestjs/microservices';
import { DomainError } from './domain-error.base';

export function mapDomainErrorToRpc(error: DomainError): RpcException {
  return new RpcException({
    status: mapErrorCodeToStatus(error.code),
    message: error.message,
    code: error.code,
    metadata: error.metadata,
  });
}

function mapErrorCodeToStatus(code: string): number {
  switch (code) {
    case 'USER_NOT_FOUND':
      return 404;
    case 'EMAIL_ALREADY_EXISTS':
      return 409;
    case 'INVALID_CREDENTIALS':
      return 401;
    case 'RESOURCE_ALREADY_EXISTS':
      return 409;
    case 'SCHEMA_ALREADY_EXISTS':
      return 409;
    case 'INVALID_SCHEMA_NAME':
      return 400;
    case 'INVALID_OPERATION':
      return 400;
    case 'VALIDATION_FAILED': //Validación fallida
      return 400;
    case 'MISSING_REQUIRED_FIELD': //Falta campo obligatorio
      return 400;
    case 'TYPE_MISMATCH': //Tipo de campo incorrecto
      return 400;
    case 'SCHEMA_VALIDATION_ERROR': //Error en validación de schema
      return 400;
    case 'DATABASE_CONNECTION_ERROR': //No se pudo conectar a la DB
      return 500;
    case 'SCHEMA_CREATION_FAILED': //No se pudo crear el schema
      return 501;
    case 'NATS_PUBLISH_ERROR': //Error al publicar en NATS
      return 502;
    case 'NATS_TIMEOUT': //Timeout esperando respuesta
      return 504;
    case 'EXTERNAL_SERVICE_ERROR': //Falla de servicio externo
      return 502;
    case 'INTERNAL_SERVER_ERROR': //Error inesperado
      return 500;
    case 'UNAUTHORIZED': //No autenticado
      return 401;
    case 'FORBIDDEN_OPERATION': //No tiene permisos
      return 401;
    case 'TOKEN_EXPIRED': //Token expirado
      return 401;
    default:
      return 500;
  }
}