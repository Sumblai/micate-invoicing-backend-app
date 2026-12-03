import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { DocumentNo } from '../value-objects/document-no.vo.js';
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
export declare class FiscalSeries extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        establishmentNumber: string;
        documentType: string;
        code: string;
        seriesYear?: number;
        contingency?: boolean;
    }): FiscalSeries;
    static rehydrate(props: FiscalSeriesProps, id: string): FiscalSeries;
    allocateDocumentNo(): {
        documentNo: DocumentNo;
        sequence: number;
    };
    close(): void;
    get id(): string;
    get state(): Readonly<FiscalSeriesProps>;
}
