import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InvalidCredentialsException extends DomainException {
  readonly code = 'INVALID_CREDENTIALS';

  constructor() {
    super('Credenciais inválidas');
  }
}
