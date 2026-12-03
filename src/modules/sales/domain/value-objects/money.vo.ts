import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — valor monetário em Kwanzas (≥ 0, máx. 2 casas decimais).
 */
export class Money extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static of(raw: number): Money {
    if (!Number.isFinite(raw) || raw < 0) {
      throw new Error(`Valor monetário inválido: ${raw}`);
    }
    if (Math.round(raw * 100) !== raw * 100) {
      throw new Error(`Valor monetário com mais de 2 casas decimais: ${raw}`);
    }
    return new Money(raw);
  }

  get value(): number {
    return this.props.value;
  }
}
