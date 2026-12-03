import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class FiscalDocumentNotFoundException extends DomainException {
  readonly code = 'FISCAL_DOCUMENT_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Documento fiscal não encontrado: ${identifier}`
        : 'Documento fiscal não encontrado',
    );
  }
}
