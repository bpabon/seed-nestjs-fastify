import { DomainError } from '../domain-error.base';

export class ResourceAlreadyExistsError extends DomainError {
  constructor(resource: string, field: string, value: string) {
    super(
      'RESOURCE_ALREADY_EXISTS',
      `${resource} already exists with ${field}: ${value}`,
      { resource, field, value },
    );
  }
}
