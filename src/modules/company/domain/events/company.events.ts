import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

export class CompanyConfigured extends BaseDomainEvent<{
  name: string;
  vatNumber: string;
  vatRegime: string;
}> {
  readonly eventName = 'CompanyConfigured';
  readonly aggregateType = 'Company';

  constructor(
    readonly aggregateId: string,
    readonly payload: { name: string; vatNumber: string; vatRegime: string },
  ) {
    super();
  }
}
