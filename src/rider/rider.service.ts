import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export type Rider = {
  userId: number;
  username: string;
  password: string;
  user_type: string;
};

@Injectable()
export class RiderService {
  // Default rider credentials
  private readonly riders: Rider[] = [
    {
      userId: 2,
      username: 'rider',
      password: 'rider',
      user_type: 'rider',
    },
  ];

  constructor(private jwtService: JwtService) {}

  async findOne(username: string): Promise<Rider | undefined> {
    return this.riders.find((rider) => rider.username === username);
  }

  async findById(userId: number): Promise<Rider | undefined> {
    return this.riders.find((rider) => rider.userId === userId);
  }

  async login(
    username: string,
    pass: string,
  ): Promise<{ access_token: string; user_type: string }> {
    const rider = await this.findOne(username);
    if (rider?.password !== pass) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: rider.userId,
      username: rider.username,
      user_type: rider.user_type,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user_type: rider.user_type,
    };
  }
}