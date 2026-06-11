import { Injectable } from '@nestjs/common';

export type HubManager = {
  userId: number;
  username: string;
  password: string;
  user_type: string;
};

@Injectable()
export class HubManagerService {
  // Fixed Hub Manager credentials - easy and fast
  private readonly hubManagers: HubManager[] = [
    {
      userId: 1,
      username: 'sajid',
      password: 'sajid',
      user_type: 'hub_manager',
    },
  ];

  async findOne(username: string): Promise<HubManager | undefined> {
    return this.hubManagers.find(
      (manager) => manager.username === username,
    );
  }
}