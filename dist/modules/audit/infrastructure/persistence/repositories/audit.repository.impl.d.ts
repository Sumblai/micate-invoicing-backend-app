import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';
import type { AuditRepository } from '../../../domain/repositories/audit.repository.js';
export declare class AuditRepositoryImpl implements AuditRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    insert(entry: AuditEntry): Promise<void>;
    findRecent(companyId: string, limit: number, offset: number): Promise<AuditEntry[]>;
    count(companyId: string): Promise<number>;
}
