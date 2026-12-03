import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { Company } from '../entities/company.entity.js';

export const COMPANY_REPOSITORY = 'COMPANY_REPOSITORY';

/** Porta do repositório de empresa (multi-tenant: uma empresa por companyId). */
export interface CompanyRepository {
  findById(companyId: string): Promise<Company | null>;
  /** Qualquer empresa registada (verificações globais). */
  findAny(): Promise<Company | null>;
  save(company: Company, ctx: TransactionContext): Promise<void>;
}
