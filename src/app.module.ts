import { Module } from '@nestjs/common';
import { HubAuthModule } from './hub_auth/hub_auth.module';
import { HubManagerModule } from './hub_manager/hub_manager.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [HubAuthModule, HubManagerModule, TasksModule],
})
export class AppModule {}
