import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

export class EstablishmentCreated extends BaseDomainEvent<{
  code: string;
  name: string;
}> {
  readonly eventName = 'EstablishmentCreated';
  readonly aggregateType = 'Establishment';

  constructor(
    readonly aggregateId: string,
    readonly payload: { code: string; name: string },
  ) {
    super();
  }
}

export class EstablishmentUpdated extends BaseDomainEvent<{
  changes: Record<string, unknown>;
}> {
  readonly eventName = 'EstablishmentUpdated';
  readonly aggregateType = 'Establishment';

  constructor(
    readonly aggregateId: string,
    readonly payload: { changes: Record<string, unknown> },
  ) {
    super();
  }
}
