import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class FiscalSeriesNotFoundException extends DomainException {
  readonly code = 'FISCAL_SERIES_NOT_FOUND';

  constructor(documentType?: string) {
    super(
      documentType
        ? `Série fiscal não disponível para o tipo ${documentType}`
        : 'Série fiscal não encontrada',
    );
  }
}
