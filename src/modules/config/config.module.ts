import { Module } from '@nestjs/common';
import { ConfigServiceService } from './services/config.service/config.service.service';
import { ConfigControllerController } from './infrastructure/controllers/config.controller/config.controller.controller';
import {
  NatsClientProvider,
  NATS_CLIENT,
} from '../../shared/provider/nats-client.provider/nats-client.provider';
import { LoggerModule } from '../../shared/logger/logger.module';
import { ConfigUsecase } from './application/use-cases/config.usecase/config.usecase';
@Module({
  imports:[LoggerModule],
  providers: [ConfigServiceService, NatsClientProvider, ConfigUsecase],
  controllers: [ConfigControllerController],
  exports: [NATS_CLIENT]
})
export class ConfigModule {}
