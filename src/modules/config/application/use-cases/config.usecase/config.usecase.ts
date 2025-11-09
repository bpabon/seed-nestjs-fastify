import { DataSource } from 'typeorm';
import {
  RequestDto,
  ResponseCreateSchema,
} from '../../../infrastructure/controllers/dto/request.dto/request.dto';
import { Injectable } from '@nestjs/common';
import { ConfigServiceService } from '../../../services/config.service/config.service.service';
import { createDataSourceForSchema } from '../../../../../config/typeorm/path-to-createDataSourceForSchema';
@Injectable()
export class ConfigUsecase {
  constructor(
    private readonly dataSource: DataSource,
    private readonly configService: ConfigServiceService,
  ) {}
  async execute(dto: RequestDto): Promise<ResponseCreateSchema> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      await this.configService.createSchemDB(queryRunner, dto.schema);
      await queryRunner.commitTransaction(); // Commit de la transacción
      // 3. Crear DataSource dinámico para el nuevo schema
      const dynamicDataSource = await createDataSourceForSchema(dto.schema);
      // 4. Ejecutar las migraciones sobre ese schema
      await dynamicDataSource.runMigrations();
      return new ResponseCreateSchema(dto.schema);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error
    } finally {
      await queryRunner.release();
    }
  }
}
