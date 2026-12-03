import { ValueObject } from '../../../../core/domain/value-object.base.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Value Object — email do utilizador (normalizado: trim + minúsculas).
 */
export class UserEmail extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): UserEmail {
    const value = raw.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(value)) {
      throw new Error(`Email inválido: "${raw}"`);
    }
    return new UserEmail(value);
  }

  get value(): string {
    return this.props.value;
  }
}
