import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class ProductNotFoundException extends DomainException {
  readonly code = 'PRODUCT_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Produto não encontrado: ${identifier}`
        : 'Produto não encontrado',
    );
  }
}
