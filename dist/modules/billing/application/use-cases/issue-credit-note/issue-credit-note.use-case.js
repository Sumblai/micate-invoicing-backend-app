"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IssueCreditNoteUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const document_type_enum_js_1 = require("../../../domain/enums/document-type.enum.js");
const fiscal_document_not_found_exception_js_1 = require("../../../domain/exceptions/fiscal-document-not-found.exception.js");
const invalid_fiscal_document_exception_js_1 = require("../../../domain/exceptions/invalid-fiscal-document.exception.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
const issue_document_use_case_js_1 = require("../issue-document/issue-document.use-case.js");
let IssueCreditNoteUseCase = class IssueCreditNoteUseCase {
    documents;
    issueDocument;
    context;
    constructor(documents, issueDocument, context) {
        this.documents = documents;
        this.issueDocument = issueDocument;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const base = await this.documents.findByDocumentNo(input.baseDocumentNo, companyId);
        if (!base) {
            throw new fiscal_document_not_found_exception_js_1.FiscalDocumentNotFoundException(input.baseDocumentNo);
        }
        const baseState = base.state;
        if (baseState.documentType === document_type_enum_js_1.DocumentType.CREDIT_NOTE) {
            throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException('Não é possível emitir nota de crédito sobre outra nota de crédito');
        }
        if (!input.reason.trim()) {
            throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException('A nota de crédito exige motivo (anulação ou rectificação)');
        }
        return this.issueDocument.execute({
            documentType: document_type_enum_js_1.DocumentType.CREDIT_NOTE,
            establishmentNumber: baseState.establishmentNumber,
            customer: {
                taxID: baseState.customerTaxID,
                country: baseState.customerCountry,
                name: baseState.customerName,
            },
            lines: baseState.lines.map((line) => ({
                productCode: line.productCode,
                description: line.description,
                quantity: line.quantity,
                unitPrice: line.unitPrice,
                discountAmount: line.discountAmount,
                taxPercentage: line.taxPercentage,
                taxExemptionCode: line.taxExemptionCode ?? undefined,
                taxExemptionReason: line.taxExemptionReason ?? undefined,
            })),
            reason: input.reason,
            referenceDocumentNo: baseState.documentNo.value,
            companyId,
        });
    }
};
exports.IssueCreditNoteUseCase = IssueCreditNoteUseCase;
exports.IssueCreditNoteUseCase = IssueCreditNoteUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, issue_document_use_case_js_1.IssueDocumentUseCase,
        authentication_1.AuthenticationContext])
], IssueCreditNoteUseCase);
//# sourceMappingURL=issue-credit-note.use-case.js.map