import { ValueObject } from '../../../../core/domain/value-object.base.js';
import { InvalidUserException } from '../exceptions/invalid-user.exception.js';

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 256;

/**
 * Value Object — nova palavra-passe do utilizador (valida a política de
 * complexidade). O hash nunca é guardado aqui: é produzido pela
 * infraestrutura (PasswordHasherService) e persistido no agregado.
 */
export class UserPassword extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): UserPassword {
    const value = raw.trim();
    if (value.length < PASSWORD_MIN_LENGTH || value.length > PASSWORD_MAX_LENGTH) {
      throw new InvalidUserException(
        `A palavra-passe deve ter entre ${PASSWORD_MIN_LENGTH} e ${PASSWORD_MAX_LENGTH} caracteres`,
      );
    }
    return new UserPassword(value);
  }

  get value(): string {
    return this.props.value;
  }
}
