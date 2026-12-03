import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InvalidUserException extends DomainException {
  readonly code = 'INVALID_USER';

  constructor(message: string) {
    super(message);
  }
}
