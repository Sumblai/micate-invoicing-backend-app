import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — quantidade de linha de venda (> 0, máx. 3 casas decimais).
 */
export class LineQuantity extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static create(raw: number): LineQuantity {
    if (!Number.isFinite(raw) || raw <= 0) {
      throw new Error(`Quantidade de linha inválida: ${raw}`);
    }
    if (Math.round(raw * 1000) !== raw * 1000) {
      throw new Error(`Quantidade com mais de 3 casas decimais: ${raw}`);
    }
    return new LineQuantity(raw);
  }

  get value(): number {
    return this.props.value;
  }
}
