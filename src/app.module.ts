import { Module } from '@nestjs/common';
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.js';
import { AdminModule } from './admin/admin.module.ts';
import { BusinessModule } from './business/business.module.ts';
import { UsersModule } from './users/users.module.ts';

@Module({
  imports: [AdminModule, BusinessModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
