import {
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Request,
} from '@nestjs/common';
import { HubAuthService } from './hub_auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('hub_auth')
export class HubAuthController {
  constructor(private hubAuthService: HubAuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    return this.hubAuthService.signIn(signInDto.username, signInDto.password);
  }

  // Protected route example
  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
