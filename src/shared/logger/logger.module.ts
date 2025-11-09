import { Global, Module } from '@nestjs/common';
import { LoggerService } from './logger.service';

@Global()
@Module({
  providers: [
    {
      provide: 'LoggerPort',
      useClass: LoggerService,
    },
    LoggerService,
  ],
  exports: ['LoggerPort', LoggerService],
})
export class LoggerModule {}
