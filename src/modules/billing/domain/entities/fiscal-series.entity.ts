import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { DocumentNo } from '../value-objects/document-no.vo.js';
import { SeriesExhaustedException } from '../exceptions/series-exhausted.exception.js';

export interface FiscalSeriesProps {
  companyId: string;
  establishmentNumber: string;
  seriesYear: number;
  documentType: string;
  code: string;
  contingency: boolean;
  status: string;
  nextNumber: number;
  createdAt: Date;
}

/**
 * Entidade FiscalSeries (agregado) — série de numeração atribuída pela AGT
 * (DE 683/25, art. 4.º). Cada emissão aloca o próximo número sequencial,
 * sem saltos e sem zeros à esquerda (art. 10.º b) do DP 71/25).
 */
export class FiscalSeries extends AggregateRoot {
  private constructor(
    private props: FiscalSeriesProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    establishmentNumber: string;
    documentType: string;
    code: string;
    seriesYear?: number;
    contingency?: boolean;
  }): FiscalSeries {
    return new FiscalSeries(
      {
        companyId: input.companyId,
        establishmentNumber: input.establishmentNumber,
        seriesYear: input.seriesYear ?? new Date().getFullYear(),
        documentType: input.documentType,
        code: input.code.trim(),
        contingency: input.contingency ?? false,
        status: 'ACTIVE',
        nextNumber: 1,
        createdAt: new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: FiscalSeriesProps, id: string): FiscalSeries {
    return new FiscalSeries(props, id);
  }

  /** Aloca o próximo número e devolve o DocumentNo completo. */
  allocateDocumentNo(): { documentNo: DocumentNo; sequence: number } {
    if (this.props.status !== 'ACTIVE') {
      throw new SeriesExhaustedException(this.props.code);
    }
    const sequence = this.props.nextNumber;
    this.props.nextNumber = sequence + 1;
    return {
      documentNo: DocumentNo.create(
        this.props.documentType,
        this.props.code,
        sequence,
      ),
      sequence,
    };
  }

  close(): void {
    this.props.status = 'CLOSED';
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<FiscalSeriesProps> {
    return this.props;
  }
}
