import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — percentagem de desconto (0–100).
 */
export class DiscountPercentage extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static of(raw: number): DiscountPercentage {
    if (!Number.isFinite(raw) || raw < 0 || raw > 100) {
      throw new Error(`Percentagem de desconto inválida: ${raw}`);
    }
    return new DiscountPercentage(raw);
  }

  get value(): number {
    return this.props.value;
  }
}
