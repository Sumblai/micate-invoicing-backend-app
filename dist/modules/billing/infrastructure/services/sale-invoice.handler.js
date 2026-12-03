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
var SaleInvoiceHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoiceHandler = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const issue_document_use_case_js_1 = require("../../application/use-cases/issue-document/issue-document.use-case.js");
const document_type_enum_js_1 = require("../../domain/enums/document-type.enum.js");
let SaleInvoiceHandler = SaleInvoiceHandler_1 = class SaleInvoiceHandler {
    issueDocument;
    logger = new common_1.Logger(SaleInvoiceHandler_1.name);
    constructor(issueDocument) {
        this.issueDocument = issueDocument;
    }
    onSaleRegistered(event) {
        void this.issueDocument
            .execute({
            companyId: event.payload.companyId,
            documentType: document_type_enum_js_1.DocumentType.INVOICE_RECEIPT,
            saleId: event.aggregateId,
        })
            .catch((error) => {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.error(`Falha ao emitir documento fiscal da venda ${event.aggregateId}: ${message}`);
        });
    }
};
exports.SaleInvoiceHandler = SaleInvoiceHandler;
__decorate([
    (0, event_emitter_1.OnEvent)('SaleRegistered'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleInvoiceHandler.prototype, "onSaleRegistered", null);
exports.SaleInvoiceHandler = SaleInvoiceHandler = SaleInvoiceHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [issue_document_use_case_js_1.IssueDocumentUseCase])
], SaleInvoiceHandler);
//# sourceMappingURL=sale-invoice.handler.js.map