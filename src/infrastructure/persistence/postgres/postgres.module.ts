import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from '../../../config/typeorm/orm.config';

@Module({
  imports: [TypeOrmModule.forRoot(typeOrmConfig)],
})
export class PostgresModule {}
