import { DomainError } from '../domain-error.base';

export class RouteNotAuthorizedError extends DomainError {
  constructor(route: string) {
    super('INVALID_AUTHORIZED', `Route not authorized ${route}`, { route });
  }
}
