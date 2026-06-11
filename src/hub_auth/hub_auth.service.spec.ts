import { Test, TestingModule } from '@nestjs/testing';
import { HubAuthService } from './hub_auth.service';

describe('HubAuthService', () => {
  let service: HubAuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HubAuthService],
    }).compile();

    service = module.get<HubAuthService>(HubAuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});