import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class ProfileNotFoundException extends DomainException {
  readonly code = 'PROFILE_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Perfil não encontrado: ${identifier}`
        : 'Perfil não encontrado',
    );
  }
}
