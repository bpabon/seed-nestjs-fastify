import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  InternalServerErrorException,
  HttpException,
} from '@nestjs/common';
import { DomainError } from './domain-error.base';

export function mapDomainErrorToHttp(error: DomainError): HttpException {
  switch (error.code) {
    case 'USER_NOT_FOUND':
      return new NotFoundException(error.message);
    case 'EMAIL_ALREADY_EXISTS':
      return new ConflictException(error.message);
    case 'INVALID_CREDENTIALS':
      return new UnauthorizedException(error.message);
    case 'INVALID_AUTHORIZED':
      return new UnauthorizedException(error.message);
    case 'RESOURCE_ALREADY_EXISTS':
      return new ConflictException(error.message);
    default:
      return new InternalServerErrorException(error.message);
  }
}
