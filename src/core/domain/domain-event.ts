import { randomUUID } from 'node:crypto';

/**
 * Evento de domínio — um facto relevante que ocorreu num agregado.
 *
 * Os eventos são imutáveis e serializáveis: são gravados no outbox
 * transaccional e publicados no event bus de forma assíncrona.
 */
export interface DomainEvent<TPayload = unknown> {
  /** Identificador único do evento (UUID v4). */
  readonly eventId: string;
  /** Nome estável do tipo de evento (ex.: "VendaRegistrada"). */
  readonly eventName: string;
  /** Tipo do agregado que originou o evento (ex.: "Venda"). */
  readonly aggregateType: string;
  /** Identificador do agregado que originou o evento. */
  readonly aggregateId: string;
  /** Momento em que o evento ocorreu. */
  readonly occurredOn: Date;
  /** Dados do evento, serializáveis para JSON. */
  readonly payload: TPayload;
}

/**
 * Classe base para eventos de domínio.
 *
 * Utilização:
 * ```ts
 * export class VendaRegistrada extends BaseDomainEvent<{ total: number }> {
 *   readonly eventName = 'VendaRegistrada';
 *   readonly aggregateType = 'Venda';
 *   constructor(readonly aggregateId: string, readonly payload: { total: number }) {
 *     super();
 *   }
 * }
 * ```
 */
export abstract class BaseDomainEvent<TPayload = unknown>
  implements DomainEvent<TPayload>
{
  readonly eventId: string = randomUUID();
  readonly occurredOn: Date = new Date();

  abstract readonly eventName: string;
  abstract readonly aggregateType: string;
  abstract readonly aggregateId: string;
  abstract readonly payload: TPayload;
}
