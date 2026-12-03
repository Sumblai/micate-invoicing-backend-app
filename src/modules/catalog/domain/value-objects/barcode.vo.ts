import { ValueObject } from '../../../../core/domain/value-object.base.js';

const BARCODE_PATTERN = /^\d{8,14}$/;

/**
 * Value Object — código de barras (EAN-8 a EAN-14, apenas dígitos).
 */
export class Barcode extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): Barcode {
    const value = raw.trim();
    if (!BARCODE_PATTERN.test(value)) {
      throw new Error(`Código de barras inválido: "${raw}"`);
    }
    return new Barcode(value);
  }

  get value(): string {
    return this.props.value;
  }
}
