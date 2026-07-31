import { Injectable } from '@nestjs/common';
import { prisma } from '@ethio-gebaya/database';

@Injectable()
export class AuditService {
  async getAuditLogs(limit: number = 50, skip: number = 0): Promise<any> {
    return prisma.auditLog.findMany({
      take: limit,
      skip: skip,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { fullName: true, email: true } },
      },
    });
  }
}
