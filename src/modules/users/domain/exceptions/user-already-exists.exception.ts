import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class UserAlreadyExistsException extends DomainException {
  readonly code = 'USER_ALREADY_EXISTS';

  constructor(email: string) {
    super(`Já existe um utilizador com o email "${email}"`);
  }
}
