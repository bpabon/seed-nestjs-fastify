import { DomainError } from '../domain-error.base';

export class InvalidSchemaNameError extends DomainError {
  constructor(schemaName: string) {
    super(
      'INVALID_SCHEMA_NAME',
      `El nombre de schema "${schemaName}" no es válido.`,
      { schemaName },
    );
  }
}