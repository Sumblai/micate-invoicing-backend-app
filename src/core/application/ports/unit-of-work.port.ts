import type { TransactionContext } from './transaction-context.js';

export const UNIT_OF_WORK_PORT = 'UNIT_OF_WORK_PORT';

/**
 * Unit of Work — executa um trabalho dentro de uma transacção de base de
 * dados, garantindo que agregados e eventos do outbox são gravados de forma
 * atómica (padrão Transactional Outbox).
 */
export interface UnitOfWorkPort {
  runInTransaction<T>(work: (ctx: TransactionContext) => Promise<T>): Promise<T>;
}
