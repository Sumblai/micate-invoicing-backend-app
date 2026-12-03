import { ValueObject } from '../../../../core/domain/value-object.base.js';

const VAT_PATTERN = /^\d{10,15}$/;

/**
 * Value Object — NIF (vatNumber) da empresa, 10 a 15 dígitos
 * (formato SAF-T(AO): SAFAOAngolaVatNumber).
 */
export class CompanyVatNumber extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): CompanyVatNumber {
    const value = raw.trim();
    if (!VAT_PATTERN.test(value)) {
      throw new Error(`NIF inválido: "${raw}"`);
    }
    return new CompanyVatNumber(value);
  }

  get value(): string {
    return this.props.value;
  }
}
