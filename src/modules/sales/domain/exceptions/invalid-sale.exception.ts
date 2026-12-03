import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InvalidSaleException extends DomainException {
  readonly code = 'INVALID_SALE';

  constructor(message: string) {
    super(message);
  }
}
