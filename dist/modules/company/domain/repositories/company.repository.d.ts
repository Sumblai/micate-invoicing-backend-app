import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { Company } from '../entities/company.entity.js';
export declare const COMPANY_REPOSITORY = "COMPANY_REPOSITORY";
export interface CompanyRepository {
    findById(companyId: string): Promise<Company | null>;
    findAny(): Promise<Company | null>;
    save(company: Company, ctx: TransactionContext): Promise<void>;
}
