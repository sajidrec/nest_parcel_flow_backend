import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { HubAuthModule } from './hub_auth/hub_auth.module';
import { HubManagerModule } from './hub_manager/hub_manager.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    HubAuthModule,
    HubManagerModule,
    TasksModule,
  ],
})
export class AppModule {}