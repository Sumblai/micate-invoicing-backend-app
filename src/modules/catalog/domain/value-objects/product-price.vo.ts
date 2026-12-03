import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — preço em Kwanzas (não negativo, máx. 2 casas decimais).
 */
export class ProductPrice extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static create(raw: number): ProductPrice {
    if (!Number.isFinite(raw) || raw < 0) {
      throw new Error(`Preço inválido: ${raw}`);
    }
    if (Math.round(raw * 100) !== raw * 100) {
      throw new Error(`Preço com mais de 2 casas decimais: ${raw}`);
    }
    return new ProductPrice(raw);
  }

  get value(): number {
    return this.props.value;
  }
}
