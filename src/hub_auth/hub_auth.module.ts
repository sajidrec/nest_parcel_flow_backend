import { Module } from '@nestjs/common';
import { HubAuthService } from './hub_auth.service';
import { HubAuthController } from './hub_auth.controller';
import { HubManagerModule } from '../hub_manager/hub_manager.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    HubManagerModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'your-secret-key-change-this',
      signOptions: { expiresIn: '1h' }, // Token expires in 1 hour
    }),
  ],
  providers: [HubAuthService, JwtStrategy],
  controllers: [HubAuthController],
})
export class HubAuthModule {}
