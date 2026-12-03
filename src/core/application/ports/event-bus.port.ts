export const EVENT_BUS_PORT = 'EVENT_BUS_PORT';

/** Mensagem publicada no event bus interno (derivada de um DomainEvent). */
export interface DomainEventMessage {
  readonly eventId: string;
  readonly eventName: string;
  readonly aggregateType: string;
  readonly aggregateId: string;
  readonly occurredOn: Date;
  readonly payload: unknown;
}

/**
 * Event Bus — publicação assíncrona de eventos de domínio.
 * Os handlers subscrevem por `eventName` (ex.: @OnEvent('VendaRegistrada')).
 */
export interface EventBusPort {
  publish(message: DomainEventMessage): void | Promise<void>;
}
