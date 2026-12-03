import type { FiscalDocument } from '../../domain/entities/fiscal-document.entity.js';
import type { FiscalSeries } from '../../domain/entities/fiscal-series.entity.js';
import type { FiscalDocumentResponse, FiscalSeriesResponse } from '../../presentation/http/dtos/responses/fiscal-document.response.js';
export declare class FiscalResponseMapper {
    static toResponse(document: FiscalDocument): FiscalDocumentResponse;
    static toResponseList(documents: FiscalDocument[]): FiscalDocumentResponse[];
    static toSeriesResponse(series: FiscalSeries): FiscalSeriesResponse;
    static toSeriesResponseList(series: FiscalSeries[]): FiscalSeriesResponse[];
}
