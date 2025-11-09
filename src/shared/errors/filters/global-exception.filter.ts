import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Response } from 'express'; // 👈 no importa, Nest usa esto como wrapper, incluso con Fastify
import { LoggerService } from '../../logger/logger.service';
import { DomainError } from '../domain-error.base';
import { mapDomainErrorToHttp } from '../http-error.mapper';
import { mapDomainErrorToRpc } from '../rpc-error.mapper';
import { mapRpcErrorToHttp } from '../rpc-to-http-error.mapper';

type HttpErrorResponse = {
  statusCode: number;
  message: string | string[];
  error?: string;
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const contextType = host.getType();
    // ============================================================
    // 🚨 CASO 1: Contexto RPC (microservicios NATS)
    // ============================================================
    if (contextType === 'rpc') {
      // Error de dominio → convertir a RpcException
      if (exception instanceof DomainError) {
        const rpcError = mapDomainErrorToRpc(exception);
        this.logger.warn(
          `RPC DomainError: ${exception.message}`,
          'GlobalExceptionFilter',
        );
        throw rpcError;
      }
      // Error ya manejado como RpcException
      if (exception instanceof RpcException) {
        this.logger.warn(
          `Handled RpcException: ${exception.message}`,
          'GlobalExceptionFilter',
        );
        throw exception;
      }
      // Error genérico no controlado
      if (exception instanceof Error) {
        this.logger.error(
          'Unhandled RPC Error',
          exception.stack,
          'GlobalExceptionFilter',
        );
        throw new RpcException({
          status: 500,
          message: 'Unexpected internal RPC error',
          code: 'INTERNAL_SERVER_ERROR',
        });
      }
      // Error desconocido (no es instancia de Error)
      throw new RpcException({
        status: 500,
        message: 'Unknown error in RPC',
        code: 'INTERNAL_SERVER_ERROR',
      });
    }

    // ============================================================
    // 🌐 CASO 2: Contexto HTTP (APIs o gateway)
    // ============================================================
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>(); // 👈 funciona con Express y Fastify (Nest hace el wrap)

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorName = 'Error';
    // --------------------------
    // (a) DomainError → HttpException
    // --------------------------
    if (exception instanceof DomainError) {
      const httpError = mapDomainErrorToHttp(exception);
      this.logger.warn(
        `HTTP DomainError: ${exception.message}`,
        'GlobalExceptionFilter',
      );

      response.status(httpError.getStatus()).send(httpError.getResponse());
      return;
    }
    // --------------------------
    // (B) Error proveniente de un microservice RPC
    //     (detectado por tener code, status y message)
    // --------------------------
    if (
      typeof exception === 'object' &&
      exception !== null &&
      'code' in exception &&
      'status' in exception &&
      'message' in exception
    ) {
      const httpError = mapRpcErrorToHttp(exception);
      this.logger.warn(
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `RPC→HTTP Error: ${exception['message']} (code: ${exception['code']})`,
        'GlobalExceptionFilter',
      );

      response.status(httpError.getStatus()).send(httpError.getResponse());
      return;
    }
    // --------------------------
    // (c) Error HTTP clásico de Nest
    // --------------------------
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else {
        const err = res as HttpErrorResponse;
        message = Array.isArray(err.message)
          ? err.message.join(', ')
          : err.message;
        errorName = exception.name;
      }
    } 
    // --------------------------
    // (d) Error JS genérico
    // --------------------------
    else if (exception instanceof Error) {
      message = exception.message;
      errorName = exception.name;
    }
    // --------------------------
    // (e) Logging según severidad
    // --------------------------
    if (status === 500) {
      this.logger.error(
        message,
        exception instanceof Error ? exception.stack : '',
        'GlobalExceptionFilter',
      );
    } else {
      this.logger.warn(message, 'GlobalExceptionFilter');
    }
    // --------------------------
    // (f) Respuesta HTTP final
    // --------------------------
    response.status(status).send({
      statusCode: status,
      message,
      error: errorName,
    });
  }
}