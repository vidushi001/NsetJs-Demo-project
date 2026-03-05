import { Test, TestingModule } from '@nestjs/testing';
import { RegistartionController } from './registartion.controller';

describe('RegistartionController', () => {
  let controller: RegistartionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RegistartionController],
    }).compile();

    controller = module.get<RegistartionController>(RegistartionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
