import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InvalidResetTokenException extends DomainException {
  readonly code = 'INVALID_TOKEN';

  constructor() {
    super('Token de recuperação inválido ou expirado');
  }
}
