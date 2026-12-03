import type { TransactionContext } from './transaction-context.js';
export declare const UNIT_OF_WORK_PORT = "UNIT_OF_WORK_PORT";
export interface UnitOfWorkPort {
    runInTransaction<T>(work: (ctx: TransactionContext) => Promise<T>): Promise<T>;
}
