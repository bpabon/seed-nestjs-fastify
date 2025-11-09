import { DomainError } from '../domain-error.base';

export class UserNotFoundError extends DomainError {
  constructor(userId: number) {
    super('USER_NOT_FOUND', `User with ID ${userId} not found`, { userId });
  }
}
