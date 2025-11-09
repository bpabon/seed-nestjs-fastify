import { Test, TestingModule } from '@nestjs/testing';
import { ConfigControllerController } from './config.controller.controller';

describe('ConfigControllerController', () => {
  let controller: ConfigControllerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConfigControllerController],
    }).compile();

    controller = module.get<ConfigControllerController>(ConfigControllerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
