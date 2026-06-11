import { Module } from '@nestjs/common';
import { HubManagerService } from './hub_manager.service';

@Module({
  providers: [HubManagerService],
  exports: [HubManagerService],
})
export class HubManagerModule {}
