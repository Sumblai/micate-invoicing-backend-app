import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class EstablishmentNotFoundException extends DomainException {
  readonly code = 'ESTABLISHMENT_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Estabelecimento não encontrado: ${identifier}`
        : 'Estabelecimento não encontrado',
    );
  }
}
