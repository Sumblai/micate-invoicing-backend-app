import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — código único do produto (1–30 caracteres).
 * Corresponde ao `ProductCode` do SAF-T(AO) e deve ser estável ao longo
 * do tempo (usado em facturas e no ficheiro de inventário).
 */
export class ProductCode extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): ProductCode {
    const value = raw.trim();
    if (value.length < 1 || value.length > 30) {
      throw new Error(`Código de produto inválido: "${raw}"`);
    }
    return new ProductCode(value);
  }

  get value(): string {
    return this.props.value;
  }
}
