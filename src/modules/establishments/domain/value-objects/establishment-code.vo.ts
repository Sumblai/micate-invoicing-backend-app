import { ValueObject } from '../../../../core/domain/value-object.base.js';

/**
 * Value Object — código do estabelecimento (1–20 caracteres).
 * Corresponde ao `establishmentNumber` dos serviços da AGT (art. 24.º do
 * DP 71/25) e deve coincidir com o registo no Portal do Contribuinte.
 */
export class EstablishmentCode extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): EstablishmentCode {
    const value = raw.trim();
    if (value.length < 1 || value.length > 20) {
      throw new Error(`Código de estabelecimento inválido: "${raw}"`);
    }
    return new EstablishmentCode(value);
  }

  get value(): string {
    return this.props.value;
  }
}
