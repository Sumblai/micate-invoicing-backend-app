import { ValueObject } from '../../../../core/domain/value-object.base.js';
import { InvalidFiscalDocumentException } from '../exceptions/invalid-fiscal-document.exception.js';

const DOCUMENT_NO_PATTERN = /^[A-Z]{2} [A-Za-z0-9-]+\/\d+$/;

/**
 * Value Object — número do documento fiscal (formato SAF-T(AO)):
 * `<código interno> <série>/<nº sequencial>`, ex.: "FT FT6325S2C/10006".
 * O número sequencial não contém zeros à esquerda.
 */
export class DocumentNo extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(documentType: string, seriesCode: string, sequence: number): DocumentNo {
    const value = `${documentType} ${seriesCode}/${sequence}`;
    if (!DOCUMENT_NO_PATTERN.test(value)) {
      throw new InvalidFiscalDocumentException(
        `Número de documento inválido: "${value}"`,
      );
    }
    return new DocumentNo(value);
  }

  static fromString(raw: string): DocumentNo {
    const value = raw.trim();
    if (!DOCUMENT_NO_PATTERN.test(value)) {
      throw new InvalidFiscalDocumentException(
        `Número de documento inválido: "${raw}"`,
      );
    }
    return new DocumentNo(value);
  }

  get value(): string {
    return this.props.value;
  }
}
