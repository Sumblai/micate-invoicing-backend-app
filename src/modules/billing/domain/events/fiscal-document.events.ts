import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';

export class FiscalDocumentIssued extends BaseDomainEvent<{
  documentNo: string;
  documentType: string;
  grossTotal: number;
  saleId: string | null;
}> {
  readonly eventName = 'FiscalDocumentIssued';
  readonly aggregateType = 'FiscalDocument';

  constructor(
    readonly aggregateId: string,
    readonly payload: {
      documentNo: string;
      documentType: string;
      grossTotal: number;
      saleId: string | null;
    },
  ) {
    super();
  }
}

export class FiscalDocumentIssuedInContingency extends BaseDomainEvent<{
  documentNo: string;
  reason: string;
}> {
  readonly eventName = 'FiscalDocumentIssuedInContingency';
  readonly aggregateType = 'FiscalDocument';

  constructor(
    readonly aggregateId: string,
    readonly payload: { documentNo: string; reason: string },
  ) {
    super();
  }
}

export class FiscalDocumentSubmitted extends BaseDomainEvent<{
  documentNo: string;
  requestId: string;
}> {
  readonly eventName = 'FiscalDocumentSubmitted';
  readonly aggregateType = 'FiscalDocument';

  constructor(
    readonly aggregateId: string,
    readonly payload: { documentNo: string; requestId: string },
  ) {
    super();
  }
}

export class FiscalDocumentValidated extends BaseDomainEvent<{
  documentNo: string;
  status: string;
}> {
  readonly eventName = 'FiscalDocumentValidated';
  readonly aggregateType = 'FiscalDocument';

  constructor(
    readonly aggregateId: string,
    readonly payload: { documentNo: string; status: string },
  ) {
    super();
  }
}

export class FiscalDocumentRejected extends BaseDomainEvent<{
  documentNo: string;
  error: string;
}> {
  readonly eventName = 'FiscalDocumentRejected';
  readonly aggregateType = 'FiscalDocument';

  constructor(
    readonly aggregateId: string,
    readonly payload: { documentNo: string; error: string },
  ) {
    super();
  }
}
