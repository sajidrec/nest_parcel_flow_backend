import { Injectable, UnauthorizedException } from '@nestjs/common';
import { HubManagerService } from '../hub_manager/hub_manager.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class HubAuthService {
  constructor(
    private hubManagerService: HubManagerService,
    private jwtService: JwtService,
  ) {}

  async signIn(
    username: string,
    pass: string,
  ): Promise<{ access_token: string; user_type: string }> {
    const hubManager = await this.hubManagerService.findOne(username);
    if (hubManager?.password === pass) {
      const payload = {
        sub: hubManager.userId,
        username: hubManager.username,
        user_type: hubManager.user_type,
      };
      return {
        access_token: await this.jwtService.signAsync(payload),
        user_type: hubManager.user_type,
      };
    }

    throw new UnauthorizedException('Invalid credentials');
  }
}
