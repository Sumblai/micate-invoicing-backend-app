import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — nome do perfil (normalizado: trim, 2–60 caracteres).
 */
export class ProfileName extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): ProfileName {
    const value = raw.trim();
    if (value.length < 2 || value.length > 60) {
      throw new Error(`Nome de perfil inválido: "${raw}"`);
    }
    return new ProfileName(value);
  }

  get value(): string {
    return this.props.value;
  }
}
