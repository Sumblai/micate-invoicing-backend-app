import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { Company } from '../../../domain/entities/company.entity.js';
import type { CompanyRepository } from '../../../domain/repositories/company.repository.js';
export declare class CompanyRepositoryImpl implements CompanyRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(companyId: string): Promise<Company | null>;
    findAny(): Promise<Company | null>;
    save(company: Company, ctx: TransactionContext): Promise<void>;
}
