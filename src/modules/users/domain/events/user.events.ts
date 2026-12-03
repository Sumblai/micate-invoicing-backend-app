import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

// ---------------------------------------------------------------------------
// Eventos de domínio do agregado User (gravados no outbox transaccional e
// publicados no event bus — consumidos, por exemplo, pela auditoria).
// ---------------------------------------------------------------------------

export class UserCreated extends BaseDomainEvent<{
  companyId: string;
  name: string;
  email: string;
  profileId: string;
}> {
  readonly eventName = 'UserCreated';
  readonly aggregateType = 'User';

  constructor(
    readonly aggregateId: string,
    readonly payload: {
      companyId: string;
      name: string;
      email: string;
      profileId: string;
    },
  ) {
    super();
  }
}

export type PasswordChangeOrigin = 'self' | 'admin' | 'reset';

export class PasswordChanged extends BaseDomainEvent<{
  origin: PasswordChangeOrigin;
}> {
  readonly eventName = 'PasswordChanged';
  readonly aggregateType = 'User';

  constructor(
    readonly aggregateId: string,
    readonly payload: { origin: PasswordChangeOrigin },
  ) {
    super();
  }
}

export class UserUpdated extends BaseDomainEvent<{
  changes: Record<string, unknown>;
}> {
  readonly eventName = 'UserUpdated';
  readonly aggregateType = 'User';

  constructor(
    readonly aggregateId: string,
    readonly payload: { changes: Record<string, unknown> },
  ) {
    super();
  }
}
