import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class ProductAlreadyExistsException extends DomainException {
  readonly code = 'PRODUCT_ALREADY_EXISTS';

  constructor(field: 'código' | 'código de barras', value: string) {
    super(`Já existe um produto com ${field} "${value}"`);
  }
}
