import { StreamableFile } from '@nestjs/common';
import { CheckDocumentStatusUseCase } from '../../../application/use-cases/check-document-status/check-document-status.use-case.js';
import { FindFiscalDocumentByIdUseCase } from '../../../application/use-cases/find-fiscal-document/find-fiscal-document.use-case.js';
import { GenerateSaftUseCase } from '../../../application/use-cases/generate-saft/generate-saft.use-case.js';
import { GetDocumentQrUseCase } from '../../../application/use-cases/get-document-qr/get-document-qr.use-case.js';
import { IssueCreditNoteUseCase } from '../../../application/use-cases/issue-credit-note/issue-credit-note.use-case.js';
import { IssueDocumentUseCase } from '../../../application/use-cases/issue-document/issue-document.use-case.js';
import { ListFiscalDocumentsUseCase } from '../../../application/use-cases/list-fiscal-documents/list-fiscal-documents.use-case.js';
import { ListFiscalSeriesUseCase } from '../../../application/use-cases/list-fiscal-series/list-fiscal-series.use-case.js';
import { RequestFiscalSeriesUseCase } from '../../../application/use-cases/request-fiscal-series/request-fiscal-series.use-case.js';
import { SubmitPendingDocumentsUseCase } from '../../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js';
import { AgtDocumentStatus, DocumentType } from '../../../domain/enums/document-type.enum.js';
import { IssueCreditNoteDto, IssueDocumentDto, RequestFiscalSeriesDto } from '../dtos/requests/fiscal-document.request.js';
import type { FiscalDocumentResponse, FiscalSeriesResponse } from '../dtos/responses/fiscal-document.response.js';
declare class ListDocumentsQueryDto {
    documentType?: DocumentType;
    agtStatus?: AgtDocumentStatus;
    saleId?: string;
    fromDate?: Date;
    toDate?: Date;
}
export declare class BillingController {
    private readonly issueDocument;
    private readonly issueCreditNote;
    private readonly findDocument;
    private readonly listDocuments;
    private readonly getDocumentQr;
    private readonly requestSeries;
    private readonly listSeries;
    private readonly submitPending;
    private readonly checkStatus;
    private readonly generateSaft;
    constructor(issueDocument: IssueDocumentUseCase, issueCreditNote: IssueCreditNoteUseCase, findDocument: FindFiscalDocumentByIdUseCase, listDocuments: ListFiscalDocumentsUseCase, getDocumentQr: GetDocumentQrUseCase, requestSeries: RequestFiscalSeriesUseCase, listSeries: ListFiscalSeriesUseCase, submitPending: SubmitPendingDocumentsUseCase, checkStatus: CheckDocumentStatusUseCase, generateSaft: GenerateSaftUseCase);
    list(query: ListDocumentsQueryDto): Promise<FiscalDocumentResponse[]>;
    issue(body: IssueDocumentDto): Promise<FiscalDocumentResponse>;
    creditNote(body: IssueCreditNoteDto): Promise<FiscalDocumentResponse>;
    checkDocumentStatus(): Promise<import("../../../application/use-cases/check-document-status/check-document-status.use-case.js").CheckDocumentStatusResult>;
    submitPendingDocuments(): Promise<import("../../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js").SubmitPendingResult>;
    getDocument(id: string): Promise<FiscalDocumentResponse>;
    getDocumentQrCode(id: string): Promise<StreamableFile>;
    listFiscalSeries(): Promise<FiscalSeriesResponse[]>;
    requestFiscalSeries(body: RequestFiscalSeriesDto): Promise<FiscalSeriesResponse>;
    generateSaftFile(kind: 'inventory' | 'invoicing', year?: string): Promise<StreamableFile>;
}
export {};
