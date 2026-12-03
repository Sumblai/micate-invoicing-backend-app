import type { DomainEvent } from './domain-event.js';

/**
 * Agregado de domínio — agrupamento de entidades e value objects tratados
 * como uma unidade consistente de alteração.
 *
 * Responsável também por recolher os seus eventos de domínio, que são
 * registados no outbox transaccional quando o agregado é persistido.
 */
export abstract class AggregateRoot {
  private readonly domainEvents: Array<DomainEvent> = [];

  /** Regista um evento de domínio para publicação posterior (outbox). */
  protected raise(event: DomainEvent): void {
    this.domainEvents.push(event);
  }

  /** Devolve os eventos pendentes e limpa a lista. */
  pullDomainEvents(): Array<DomainEvent> {
    const events = [...this.domainEvents];
    this.domainEvents.length = 0;
    return events;
  }

  /** Número de eventos pendentes. */
  get pendingDomainEvents(): number {
    return this.domainEvents.length;
  }
}
