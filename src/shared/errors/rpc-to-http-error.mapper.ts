import { HttpException } from '@nestjs/common';

export function mapRpcErrorToHttp(rpcError: any): HttpException {
  // Si ya es un HttpException, devuélvelo tal cual
  if (rpcError instanceof HttpException) return rpcError;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  const status = rpcError?.status ?? 500;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  const message = rpcError?.message ?? 'Error interno del microservicio remoto';
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  const code = rpcError?.code ?? 'INTERNAL_SERVER_ERROR';

  return new HttpException(
    {
      statusCode: status,
      message,
      code,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      metadata: rpcError?.metadata ?? null,
    },
    status,
  );
}
