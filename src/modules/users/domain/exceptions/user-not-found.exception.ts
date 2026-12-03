import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class UserNotFoundException extends DomainException {
  readonly code = 'USER_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Utilizador não encontrado: ${identifier}`
        : 'Utilizador não encontrado',
    );
  }
}
