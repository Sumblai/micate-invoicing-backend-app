import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class EstablishmentAlreadyExistsException extends DomainException {
  readonly code = 'ESTABLISHMENT_ALREADY_EXISTS';

  constructor(code: string) {
    super(`Já existe um estabelecimento com o código "${code}"`);
  }
}
