import { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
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
export declare class FiscalSeriesPersistenceMapper {
    static toDomain(row: FiscalSeriesRow): FiscalSeries;
}
