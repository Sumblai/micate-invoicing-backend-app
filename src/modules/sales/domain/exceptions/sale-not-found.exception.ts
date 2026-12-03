import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class SaleNotFoundException extends DomainException {
  readonly code = 'SALE_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Venda não encontrada: ${identifier}`
        : 'Venda não encontrada',
    );
  }
}
