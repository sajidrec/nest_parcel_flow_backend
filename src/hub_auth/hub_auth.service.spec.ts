import { Test, TestingModule } from '@nestjs/testing';
import { HubAuthService } from './hub_auth.service';
import { HubManagerService } from '../hub_manager/hub_manager.service';
import { JwtService } from '@nestjs/jwt';

describe('HubAuthService', () => {
  let service: HubAuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HubAuthService,
        {
          provide: HubManagerService,
          useValue: { findOne: jest.fn() },
        },
        {
          provide: JwtService,
          useValue: { signAsync: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<HubAuthService>(HubAuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
