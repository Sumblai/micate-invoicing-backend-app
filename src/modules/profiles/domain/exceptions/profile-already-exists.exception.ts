import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class ProfileAlreadyExistsException extends DomainException {
  readonly code = 'PROFILE_ALREADY_EXISTS';

  constructor(name: string) {
    super(`Já existe um perfil com o nome "${name}"`);
  }
}
