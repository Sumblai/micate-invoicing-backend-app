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
exports.BillingController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const fiscal_response_mapper_js_1 = require("../../../application/mappers/fiscal-response.mapper.js");
const check_document_status_use_case_js_1 = require("../../../application/use-cases/check-document-status/check-document-status.use-case.js");
const find_fiscal_document_use_case_js_1 = require("../../../application/use-cases/find-fiscal-document/find-fiscal-document.use-case.js");
const generate_saft_use_case_js_1 = require("../../../application/use-cases/generate-saft/generate-saft.use-case.js");
const get_document_qr_use_case_js_1 = require("../../../application/use-cases/get-document-qr/get-document-qr.use-case.js");
const issue_credit_note_use_case_js_1 = require("../../../application/use-cases/issue-credit-note/issue-credit-note.use-case.js");
const issue_document_use_case_js_1 = require("../../../application/use-cases/issue-document/issue-document.use-case.js");
const list_fiscal_documents_use_case_js_1 = require("../../../application/use-cases/list-fiscal-documents/list-fiscal-documents.use-case.js");
const list_fiscal_series_use_case_js_1 = require("../../../application/use-cases/list-fiscal-series/list-fiscal-series.use-case.js");
const request_fiscal_series_use_case_js_1 = require("../../../application/use-cases/request-fiscal-series/request-fiscal-series.use-case.js");
const submit_pending_documents_use_case_js_1 = require("../../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js");
const document_type_enum_js_1 = require("../../../domain/enums/document-type.enum.js");
const fiscal_document_request_js_1 = require("../dtos/requests/fiscal-document.request.js");
const billing_policy_js_1 = require("../policies/billing.policy.js");
class ListDocumentsQueryDto {
    documentType;
    agtStatus;
    saleId;
    fromDate;
    toDate;
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(document_type_enum_js_1.DocumentType),
    __metadata("design:type", String)
], ListDocumentsQueryDto.prototype, "documentType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(document_type_enum_js_1.AgtDocumentStatus),
    __metadata("design:type", String)
], ListDocumentsQueryDto.prototype, "agtStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ListDocumentsQueryDto.prototype, "saleId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], ListDocumentsQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], ListDocumentsQueryDto.prototype, "toDate", void 0);
let BillingController = class BillingController {
    issueDocument;
    issueCreditNote;
    findDocument;
    listDocuments;
    getDocumentQr;
    requestSeries;
    listSeries;
    submitPending;
    checkStatus;
    generateSaft;
    constructor(issueDocument, issueCreditNote, findDocument, listDocuments, getDocumentQr, requestSeries, listSeries, submitPending, checkStatus, generateSaft) {
        this.issueDocument = issueDocument;
        this.issueCreditNote = issueCreditNote;
        this.findDocument = findDocument;
        this.listDocuments = listDocuments;
        this.getDocumentQr = getDocumentQr;
        this.requestSeries = requestSeries;
        this.listSeries = listSeries;
        this.submitPending = submitPending;
        this.checkStatus = checkStatus;
        this.generateSaft = generateSaft;
    }
    async list(query) {
        const documents = await this.listDocuments.execute({
            documentType: query.documentType,
            agtStatus: query.agtStatus,
            saleId: query.saleId,
            fromDate: query.fromDate,
            toDate: query.toDate,
        });
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toResponseList(documents);
    }
    async issue(body) {
        const document = await this.issueDocument.execute(body);
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toResponse(document);
    }
    async creditNote(body) {
        const document = await this.issueCreditNote.execute(body);
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toResponse(document);
    }
    checkDocumentStatus() {
        return this.checkStatus.execute();
    }
    submitPendingDocuments() {
        return this.submitPending.execute();
    }
    async getDocument(id) {
        const document = await this.findDocument.execute(id);
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toResponse(document);
    }
    async getDocumentQrCode(id) {
        const result = await this.getDocumentQr.execute(id);
        return new common_1.StreamableFile(result.png);
    }
    async listFiscalSeries() {
        const series = await this.listSeries.execute();
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toSeriesResponseList(series);
    }
    async requestFiscalSeries(body) {
        const result = await this.requestSeries.execute(body);
        return fiscal_response_mapper_js_1.FiscalResponseMapper.toSeriesResponse(result.series);
    }
    async generateSaftFile(kind, year) {
        const result = await this.generateSaft.execute({
            kind,
            year: year ? Number(year) : undefined,
        });
        return new common_1.StreamableFile(Buffer.from(result.xml, 'utf8'), {
            type: 'application/xml; charset=utf-8',
            disposition: `attachment; filename="${result.filename}"`,
        });
    }
};
exports.BillingController = BillingController;
__decorate([
    (0, common_1.Get)('documents'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListDocumentsQueryDto]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('documents'),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fiscal_document_request_js_1.IssueDocumentDto]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "issue", null);
__decorate([
    (0, common_1.Post)('documents/credit-note'),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fiscal_document_request_js_1.IssueCreditNoteDto]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "creditNote", null);
__decorate([
    (0, common_1.Post)('documents/check-status'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "checkDocumentStatus", null);
__decorate([
    (0, common_1.Post)('documents/submit-pending'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "submitPendingDocuments", null);
__decorate([
    (0, common_1.Get)('documents/:id'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "getDocument", null);
__decorate([
    (0, common_1.Get)('documents/:id/qr'),
    authorization_1.Can.Anyone(),
    (0, common_1.Header)('Content-Type', 'image/png'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "getDocumentQrCode", null);
__decorate([
    (0, common_1.Get)('series'),
    authorization_1.Can.Anyone(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "listFiscalSeries", null);
__decorate([
    (0, common_1.Post)('series'),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fiscal_document_request_js_1.RequestFiscalSeriesDto]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "requestFiscalSeries", null);
__decorate([
    (0, common_1.Get)('saft/:kind'),
    (0, authorization_1.Can)(billing_policy_js_1.BillingPolicy, 'manage'),
    (0, common_1.Header)('Content-Type', 'application/xml; charset=utf-8'),
    __param(0, (0, common_1.Param)('kind')),
    __param(1, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], BillingController.prototype, "generateSaftFile", null);
exports.BillingController = BillingController = __decorate([
    (0, common_1.Controller)('billing'),
    __metadata("design:paramtypes", [issue_document_use_case_js_1.IssueDocumentUseCase,
        issue_credit_note_use_case_js_1.IssueCreditNoteUseCase,
        find_fiscal_document_use_case_js_1.FindFiscalDocumentByIdUseCase,
        list_fiscal_documents_use_case_js_1.ListFiscalDocumentsUseCase,
        get_document_qr_use_case_js_1.GetDocumentQrUseCase,
        request_fiscal_series_use_case_js_1.RequestFiscalSeriesUseCase,
        list_fiscal_series_use_case_js_1.ListFiscalSeriesUseCase,
        submit_pending_documents_use_case_js_1.SubmitPendingDocumentsUseCase,
        check_document_status_use_case_js_1.CheckDocumentStatusUseCase,
        generate_saft_use_case_js_1.GenerateSaftUseCase])
], BillingController);
//# sourceMappingURL=billing.controller.js.map