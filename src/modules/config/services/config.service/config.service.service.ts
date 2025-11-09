import { Injectable } from '@nestjs/common';
import { QueryRunner } from 'typeorm';
import { InvalidSchemaNameError } from '../../../../shared/errors/specific/invalid-schema-name.error';
import { mapDomainErrorToRpc } from '../../../../shared/errors/rpc-error.mapper';

@Injectable()
export class ConfigServiceService {
  async createSchemDB(
    queryRunner: QueryRunner,
    nameSchema: string,
  ): Promise<any> {
    const isValid = /^[A-Za-z_][A-Za-z0-9_]*$/.test(nameSchema);
    if (!isValid) {
      throw mapDomainErrorToRpc(new InvalidSchemaNameError(nameSchema));
    }
    return await queryRunner.query(`CREATE SCHEMA IF NOT EXISTS ${nameSchema}`);
  }
}
