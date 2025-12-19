import { Module } from '@nestjs/common';
import { IssuesService } from './issues.service';
import { IssuesController } from './issues.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { ActivityModule } from '../activity/activity.module';

@Module({
  imports: [
    PrismaModule,
    ActivityModule, 
  ],
  controllers: [IssuesController],
  providers: [IssuesService],
})
export class IssuesModule {}
