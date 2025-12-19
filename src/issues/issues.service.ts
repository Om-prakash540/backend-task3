import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class IssuesService {
  constructor(
    private prisma: PrismaService,
    private activity: ActivityService,
  ) {}

  create(dto: any, user: any) {
    return this.prisma.issue.create({
      data: {
        ...dto,
        status: 'OPEN',
        organizationId: user.organizationId,
      },
    });
  }

  findAll(user: any) {
    return this.prisma.issue.findMany({
      where: { organizationId: user.organizationId },
    });
  }

  async findOne(id: string, user: any) {
    const issue = await this.prisma.issue.findFirst({
      where: { id, organizationId: user.organizationId },
    });

    if (!issue) {
      throw new NotFoundException('Issue not found');
    }

    return issue;
  }

  async update(id: string, dto: any, user: any) {
    const issue = await this.findOne(id, user);

    if (dto.status && dto.status !== issue.status) {
      await this.activity.log(
        id,
        'STATUS_CHANGED',
        issue.status,
        dto.status,
      );
    }

    if (dto.assigneeId && dto.assigneeId !== issue.assigneeId) {
      await this.activity.log(
        id,
        'ASSIGNEE_CHANGED',
        issue.assigneeId ?? undefined,
        dto.assigneeId,
      );
    }

    return this.prisma.issue.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, user: any) {
    await this.findOne(id, user);
    return this.prisma.issue.delete({ where: { id } });
  }
}
