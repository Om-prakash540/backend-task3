import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private prisma: PrismaService) {}

  log(
    issueId: string,
    action: string,
    oldValue?: string | null,
    newValue?: string | null,
  ) {
    return this.prisma.activity.create({
      data: {
        issueId,
        action,
        oldValue,
        newValue,
      },
    });
  }
}
