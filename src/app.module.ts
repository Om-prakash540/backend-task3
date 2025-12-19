import { Module, MiddlewareConsumer } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { IssuesModule } from './issues/issues.module';
import { ActivityModule } from './activity/activity.module';
import { UserContextMiddleware } from './common/middleware/user-context.middleware';


@Module({
imports: [PrismaModule, IssuesModule, ActivityModule],
})
export class AppModule {
configure(consumer: MiddlewareConsumer) {
consumer.apply(UserContextMiddleware).forRoutes('*');
}
}


