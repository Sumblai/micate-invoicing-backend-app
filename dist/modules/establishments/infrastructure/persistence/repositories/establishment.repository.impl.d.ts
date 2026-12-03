import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import type { EstablishmentRepository } from '../../../domain/repositories/establishment.repository.js';
export declare class EstablishmentRepositoryImpl implements EstablishmentRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<Establishment | null>;
    findByCode(companyId: string, code: string): Promise<Establishment | null>;
    findAll(companyId: string): Promise<Establishment[]>;
    save(establishment: Establishment, ctx: TransactionContext): Promise<void>;
}
