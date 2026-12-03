import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { Establishment } from '../entities/establishment.entity.js';

export const ESTABLISHMENT_REPOSITORY = 'ESTABLISHMENT_REPOSITORY';

/** Porta do repositório de estabelecimentos. */
export interface EstablishmentRepository {
  findById(id: string): Promise<Establishment | null>;
  findByCode(companyId: string, code: string): Promise<Establishment | null>;
  findAll(companyId: string): Promise<Establishment[]>;
  save(establishment: Establishment, ctx: TransactionContext): Promise<void>;
}
