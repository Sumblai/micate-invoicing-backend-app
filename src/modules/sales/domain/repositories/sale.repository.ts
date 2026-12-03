import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { SaleFilter } from '../../application/interfaces/sale-filter.interface.js';
import type { Sale } from '../entities/sale.entity.js';

export const SALE_REPOSITORY = 'SALE_REPOSITORY';

/** Porta do repositório de vendas. */
export interface SaleRepository {
  findById(id: string, companyId: string): Promise<Sale | null>;
  findByNumber(number: number, companyId: string): Promise<Sale | null>;
  findAll(companyId: string, filter?: SaleFilter): Promise<Sale[]>;
  save(sale: Sale, ctx: TransactionContext): Promise<void>;
}
