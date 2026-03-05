import { Test, TestingModule } from '@nestjs/testing';
import { RegistartionService } from './registartion.service';

describe('RegistartionService', () => {
  let service: RegistartionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RegistartionService],
    }).compile();

    service = module.get<RegistartionService>(RegistartionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
