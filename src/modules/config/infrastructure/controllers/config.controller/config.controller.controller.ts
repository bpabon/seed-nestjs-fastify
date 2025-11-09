import { Controller, Get } from '@nestjs/common';
import {
  RequestDto,
  ResponseCreateSchema,
} from '../dto/request.dto/request.dto';
// import { ApiBody, ApiCreatedResponse } from '@nestjs/swagger';
import { MessagePattern } from '@nestjs/microservices';
import { ConfigUsecase } from '../../../application/use-cases/config.usecase/config.usecase';
import { ApiCreatedResponse } from '@nestjs/swagger';

@Controller('config.controller')
export class ConfigControllerController {
  constructor(private readonly configUseCase: ConfigUsecase) {}
  @MessagePattern('NewChema')
  async handleGetData(payload: RequestDto): Promise<ResponseCreateSchema> {
    return await this.configUseCase.execute(payload);
  }
  @Get('health')
  @ApiCreatedResponse({
    description: 'End Point to check service health',
    type: String,
  })
  healthCheck(): string {
    return 'OK';
  }
}
