import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

export class CashRegisterOpened extends BaseDomainEvent<{
  companyId: string;
  openedBy: string;
  openingAmount: number;
}> {
  readonly eventName = 'CashRegisterOpened';
  readonly aggregateType = 'CashRegister';

  constructor(
    readonly aggregateId: string,
    readonly payload: { companyId: string; openedBy: string; openingAmount: number },
  ) {
    super();
  }
}

export class CashRegisterClosed extends BaseDomainEvent<{
  closedBy: string;
  closingAmount: number;
  expectedAmount: number;
}> {
  readonly eventName = 'CashRegisterClosed';
  readonly aggregateType = 'CashRegister';

  constructor(
    readonly aggregateId: string,
    readonly payload: {
      closedBy: string;
      closingAmount: number;
      expectedAmount: number;
    },
  ) {
    super();
  }
}

export class CashMovementRegistered extends BaseDomainEvent<{
  kind: string;
  amount: number;
  description: string;
}> {
  readonly eventName = 'CashMovementRegistered';
  readonly aggregateType = 'CashRegister';

  constructor(
    readonly aggregateId: string,
    readonly payload: { kind: string; amount: number; description: string },
  ) {
    super();
  }
}
