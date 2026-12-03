import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import {
  EVENT_BUS_PORT,
  type EventBusPort,
} from '../../application/ports/event-bus.port.js';
import { PrismaService } from '../persistence/prisma.service.js';

const BATCH_SIZE = 50;

/**
 * Processador do outbox — publica no event bus os eventos pendentes.
 *
 * Garantia "at-least-once": em caso de falha, o evento fica na tabela e
 * é reprocessado (com contagem de tentativas e último erro guardados).
 * Os handlers consumidores devem ser idempotentes.
 */
@Injectable()
export class OutboxProcessor {
  private readonly logger = new Logger(OutboxProcessor.name);
  private processing = false;

  constructor(
    private readonly prisma: PrismaService,
    @Inject(EVENT_BUS_PORT) private readonly eventBus: EventBusPort,
  ) {}

  @Cron(CronExpression.EVERY_10_SECONDS)
  async processPendingEvents(): Promise<void> {
    if (this.processing) return;
    this.processing = true;

    try {
      const pending = await this.prisma.outboxEvent.findMany({
        where: { publishedOn: null },
        orderBy: { occurredOn: 'asc' },
        take: BATCH_SIZE,
      });

      for (const event of pending) {
        try {
          await this.eventBus.publish({
            eventId: event.id,
            eventName: event.eventType,
            aggregateType: event.aggregateType,
            aggregateId: event.aggregateId,
            occurredOn: event.occurredOn,
            payload: event.payload,
          });

          await this.prisma.outboxEvent.update({
            where: { id: event.id },
            data: { publishedOn: new Date(), attempts: { increment: 1 } },
          });
        } catch (error: unknown) {
          const message = error instanceof Error ? error.message : String(error);
          this.logger.error(
            `Falha ao publicar evento ${event.eventType} (${event.id}): ${message}`,
          );
          await this.prisma.outboxEvent.update({
            where: { id: event.id },
            data: { attempts: { increment: 1 }, lastError: message },
          });
        }
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Falha no processamento do outbox: ${message}`);
    } finally {
      this.processing = false;
    }
  }
}
