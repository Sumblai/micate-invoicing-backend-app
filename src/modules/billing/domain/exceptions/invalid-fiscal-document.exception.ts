import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InvalidFiscalDocumentException extends DomainException {
  readonly code = 'INVALID_FISCAL_DOCUMENT';

  constructor(message: string) {
    super(message);
  }
}
