import type { DomainEvent } from '../../domain/domain-event.js';
import type { TransactionContext } from './transaction-context.js';
export declare const OUTBOX_PORT = "OUTBOX_PORT";
export interface OutboxPort {
    record(events: readonly DomainEvent[], ctx: TransactionContext): Promise<void>;
}
