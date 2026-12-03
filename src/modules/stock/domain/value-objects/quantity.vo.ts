import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — quantidade (≥ 0, máx. 3 casas decimais).
 * `positive()` exige > 0 (para movimentações).
 */
export class Quantity extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static of(raw: number): Quantity {
    if (!Number.isFinite(raw) || raw < 0) {
      throw new Error(`Quantidade inválida: ${raw}`);
    }
    if (Math.round(raw * 1000) !== raw * 1000) {
      throw new Error(`Quantidade com mais de 3 casas decimais: ${raw}`);
    }
    return new Quantity(raw);
  }

  static positive(raw: number): Quantity {
    const quantity = Quantity.of(raw);
    if (quantity.value === 0) {
      throw new Error('A quantidade tem de ser maior que zero');
    }
    return quantity;
  }

  get value(): number {
    return this.props.value;
  }
}
