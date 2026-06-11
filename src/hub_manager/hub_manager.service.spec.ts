import { Test, TestingModule } from '@nestjs/testing';
import { HubManagerService } from './hub_manager.service';

describe('HubManagerService', () => {
  let service: HubManagerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HubManagerService],
    }).compile();

    service = module.get<HubManagerService>(HubManagerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
