import type { DomainEvent } from '../../domain/domain-event.js';
import type { OutboxPort } from '../../application/ports/outbox.port.js';
import type { TransactionContext } from '../../application/ports/transaction-context.js';
export declare class OutboxService implements OutboxPort {
    record(events: readonly DomainEvent[], ctx: TransactionContext): Promise<void>;
}
