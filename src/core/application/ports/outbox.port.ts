import type { DomainEvent } from '../../domain/domain-event.js';
import type { TransactionContext } from './transaction-context.js';

export const OUTBOX_PORT = 'OUTBOX_PORT';

/**
 * Outbox transaccional — regista eventos de domínio na MESMA transacção
 * em que o agregado é persistido. Um processador posterior publica-os no
 * event bus (garantia de "at-least-once").
 */
export interface OutboxPort {
  record(events: readonly DomainEvent[], ctx: TransactionContext): Promise<void>;
}
