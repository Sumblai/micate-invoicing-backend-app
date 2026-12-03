import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

export class ProductCreated extends BaseDomainEvent<{
  companyId: string;
  code: string;
  name: string;
  salePrice: number;
}> {
  readonly eventName = 'ProductCreated';
  readonly aggregateType = 'Product';

  constructor(
    readonly aggregateId: string,
    readonly payload: { companyId: string; code: string; name: string; salePrice: number },
  ) {
    super();
  }
}

export class ProductUpdated extends BaseDomainEvent<{
  changes: Record<string, unknown>;
}> {
  readonly eventName = 'ProductUpdated';
  readonly aggregateType = 'Product';

  constructor(
    readonly aggregateId: string,
    readonly payload: { changes: Record<string, unknown> },
  ) {
    super();
  }
}
