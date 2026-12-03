import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class FiscalDocumentIssued extends BaseDomainEvent<{
    documentNo: string;
    documentType: string;
    grossTotal: number;
    saleId: string | null;
}> {
    readonly aggregateId: string;
    readonly payload: {
        documentNo: string;
        documentType: string;
        grossTotal: number;
        saleId: string | null;
    };
    readonly eventName = "FiscalDocumentIssued";
    readonly aggregateType = "FiscalDocument";
    constructor(aggregateId: string, payload: {
        documentNo: string;
        documentType: string;
        grossTotal: number;
        saleId: string | null;
    });
}
export declare class FiscalDocumentIssuedInContingency extends BaseDomainEvent<{
    documentNo: string;
    reason: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        documentNo: string;
        reason: string;
    };
    readonly eventName = "FiscalDocumentIssuedInContingency";
    readonly aggregateType = "FiscalDocument";
    constructor(aggregateId: string, payload: {
        documentNo: string;
        reason: string;
    });
}
export declare class FiscalDocumentSubmitted extends BaseDomainEvent<{
    documentNo: string;
    requestId: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        documentNo: string;
        requestId: string;
    };
    readonly eventName = "FiscalDocumentSubmitted";
    readonly aggregateType = "FiscalDocument";
    constructor(aggregateId: string, payload: {
        documentNo: string;
        requestId: string;
    });
}
export declare class FiscalDocumentValidated extends BaseDomainEvent<{
    documentNo: string;
    status: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        documentNo: string;
        status: string;
    };
    readonly eventName = "FiscalDocumentValidated";
    readonly aggregateType = "FiscalDocument";
    constructor(aggregateId: string, payload: {
        documentNo: string;
        status: string;
    });
}
export declare class FiscalDocumentRejected extends BaseDomainEvent<{
    documentNo: string;
    error: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        documentNo: string;
        error: string;
    };
    readonly eventName = "FiscalDocumentRejected";
    readonly aggregateType = "FiscalDocument";
    constructor(aggregateId: string, payload: {
        documentNo: string;
        error: string;
    });
}
