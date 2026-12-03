import { Injectable } from '@nestjs/common';
import type { DomainEvent } from '../../domain/domain-event.js';
import type { OutboxPort } from '../../application/ports/outbox.port.js';
import type { TransactionContext } from '../../application/ports/transaction-context.js';
import { Prisma } from '../../../generated/prisma/client.js';

/**
 * Outbox transaccional sobre Prisma.
 *
 * `record` tem de ser chamado com o mesmo TransactionContext em que o
 * agregado é persistido — assim, ou o agregado e os seus eventos são
 * gravados ambos, ou nenhum (atomicidade).
 */
@Injectable()
export class OutboxService implements OutboxPort {
  async record(
    events: readonly DomainEvent[],
    ctx: TransactionContext,
  ): Promise<void> {
    if (events.length === 0) return;

    const tx = ctx.handle as Prisma.TransactionClient;

    await tx.outboxEvent.createMany({
      data: events.map((event) => ({
        eventType: event.eventName,
        aggregateType: event.aggregateType,
        aggregateId: event.aggregateId,
        payload: event.payload as Prisma.InputJsonValue,
        occurredOn: event.occurredOn,
      })),
    });
  }
}
