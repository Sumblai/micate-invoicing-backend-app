import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';
export declare class SeriesExhaustedException extends DomainException {
    readonly code = "SERIES_EXHAUSTED";
    constructor(seriesCode: string);
}
