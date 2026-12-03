import { FiscalSeries, type FiscalSeriesProps } from '../../../domain/entities/fiscal-series.entity.js';

export interface FiscalSeriesRow {
  id: string;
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

/** Mapper — linha da BD ↔ entidade de domínio. */
export class FiscalSeriesPersistenceMapper {
  static toDomain(row: FiscalSeriesRow): FiscalSeries {
    const props: FiscalSeriesProps = {
      companyId: row.companyId,
      establishmentNumber: row.establishmentNumber,
      seriesYear: row.seriesYear,
      documentType: row.documentType,
      code: row.code,
      contingency: row.contingency,
      status: row.status,
      nextNumber: row.nextNumber,
      createdAt: row.createdAt,
    };
    return FiscalSeries.rehydrate(props, row.id);
  }
}
