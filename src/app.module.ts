import { Module } from '@nestjs/common';
import { GlobalConfigModule } from './config/config.module';
import { LoggerModule } from './shared/logger/logger.module';
import { PostgresModule } from './infrastructure/persistence/postgres/postgres.module';
import { ConfigModule } from './modules/config/config.module';
@Module({
  imports: [GlobalConfigModule, LoggerModule, PostgresModule, ConfigModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
