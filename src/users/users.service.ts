import { Injectable } from '@nestjs/common';

export type User = {
  userId: number;
  username: string;
  password: string;
};

@Injectable()
export class UsersService {
  // Fixed Hub Manager credentials - easy and fast
  private readonly hubManagers: User[] = [
    {
      userId: 1,
      username: 'sajid',
      password: 'sajid',
    },
  ];

  async findOne(username: string): Promise<User | undefined> {
    return this.hubManagers.find(
      (manager) => manager.username === username,
    );
  }
}