"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingModule = void 0;
const common_1 = require("@nestjs/common");
const catalog_module_js_1 = require("../catalog/catalog.module.js");
const company_module_js_1 = require("../company/company.module.js");
const sales_module_js_1 = require("../sales/sales.module.js");
const stock_module_js_1 = require("../stock/stock.module.js");
const check_document_status_use_case_js_1 = require("./application/use-cases/check-document-status/check-document-status.use-case.js");
const find_fiscal_document_use_case_js_1 = require("./application/use-cases/find-fiscal-document/find-fiscal-document.use-case.js");
const generate_saft_use_case_js_1 = require("./application/use-cases/generate-saft/generate-saft.use-case.js");
const get_document_qr_use_case_js_1 = require("./application/use-cases/get-document-qr/get-document-qr.use-case.js");
const issue_credit_note_use_case_js_1 = require("./application/use-cases/issue-credit-note/issue-credit-note.use-case.js");
const issue_document_use_case_js_1 = require("./application/use-cases/issue-document/issue-document.use-case.js");
const list_fiscal_documents_use_case_js_1 = require("./application/use-cases/list-fiscal-documents/list-fiscal-documents.use-case.js");
const list_fiscal_series_use_case_js_1 = require("./application/use-cases/list-fiscal-series/list-fiscal-series.use-case.js");
const request_fiscal_series_use_case_js_1 = require("./application/use-cases/request-fiscal-series/request-fiscal-series.use-case.js");
const submit_pending_documents_use_case_js_1 = require("./application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js");
const fiscal_document_repository_js_1 = require("./domain/repositories/fiscal-document.repository.js");
const generator_ports_interface_js_1 = require("./application/interfaces/generator-ports.interface.js");
const agt_gateway_interface_js_1 = require("./application/interfaces/agt-gateway.interface.js");
const document_hash_service_js_1 = require("./domain/services/document-hash.service.js");
const tax_calculator_domain_service_js_1 = require("./domain/services/tax-calculator.domain.service.js");
const fiscal_document_repository_impl_js_1 = require("./infrastructure/persistence/repositories/fiscal-document.repository.impl.js");
const agt_rest_gateway_js_1 = require("./infrastructure/services/agt-rest.gateway.js");
const agt_submission_processor_js_1 = require("./infrastructure/services/agt-submission.processor.js");
const jws_signer_service_js_1 = require("./infrastructure/services/jws-signer.service.js");
const qr_code_generator_service_js_1 = require("./infrastructure/services/qr-code.generator.service.js");
const saft_generator_service_js_1 = require("./infrastructure/services/saft-generator.service.js");
const sale_invoice_handler_js_1 = require("./infrastructure/services/sale-invoice.handler.js");
const signing_keys_service_js_1 = require("./infrastructure/services/signing-keys.service.js");
const billing_controller_js_1 = require("./presentation/http/controllers/billing.controller.js");
const billing_policy_js_1 = require("./presentation/http/policies/billing.policy.js");
let BillingModule = class BillingModule {
};
exports.BillingModule = BillingModule;
exports.BillingModule = BillingModule = __decorate([
    (0, common_1.Module)({
        imports: [company_module_js_1.CompanyModule, sales_module_js_1.SalesModule, catalog_module_js_1.CatalogModule, stock_module_js_1.StockModule],
        controllers: [billing_controller_js_1.BillingController],
        providers: [
            issue_document_use_case_js_1.IssueDocumentUseCase,
            issue_credit_note_use_case_js_1.IssueCreditNoteUseCase,
            find_fiscal_document_use_case_js_1.FindFiscalDocumentByIdUseCase,
            list_fiscal_documents_use_case_js_1.ListFiscalDocumentsUseCase,
            get_document_qr_use_case_js_1.GetDocumentQrUseCase,
            request_fiscal_series_use_case_js_1.RequestFiscalSeriesUseCase,
            list_fiscal_series_use_case_js_1.ListFiscalSeriesUseCase,
            submit_pending_documents_use_case_js_1.SubmitPendingDocumentsUseCase,
            check_document_status_use_case_js_1.CheckDocumentStatusUseCase,
            generate_saft_use_case_js_1.GenerateSaftUseCase,
            tax_calculator_domain_service_js_1.TaxCalculatorService,
            document_hash_service_js_1.DocumentHashService,
            fiscal_document_repository_impl_js_1.FiscalDocumentRepositoryImpl,
            fiscal_document_repository_impl_js_1.FiscalSeriesRepositoryImpl,
            { provide: fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY, useExisting: fiscal_document_repository_impl_js_1.FiscalDocumentRepositoryImpl },
            { provide: fiscal_document_repository_js_1.FISCAL_SERIES_REPOSITORY, useExisting: fiscal_document_repository_impl_js_1.FiscalSeriesRepositoryImpl },
            signing_keys_service_js_1.SigningKeysService,
            jws_signer_service_js_1.JwsSignerService,
            { provide: generator_ports_interface_js_1.DOCUMENT_SIGNER, useExisting: jws_signer_service_js_1.JwsSignerService },
            agt_rest_gateway_js_1.AgtRestGateway,
            { provide: agt_gateway_interface_js_1.AGT_GATEWAY, useExisting: agt_rest_gateway_js_1.AgtRestGateway },
            qr_code_generator_service_js_1.QrCodeGeneratorService,
            { provide: generator_ports_interface_js_1.QR_CODE_GENERATOR, useExisting: qr_code_generator_service_js_1.QrCodeGeneratorService },
            saft_generator_service_js_1.SaftGeneratorService,
            { provide: generator_ports_interface_js_1.SAFT_GENERATOR, useExisting: saft_generator_service_js_1.SaftGeneratorService },
            sale_invoice_handler_js_1.SaleInvoiceHandler,
            agt_submission_processor_js_1.AgtSubmissionProcessor,
            billing_policy_js_1.BillingPolicy,
        ],
        exports: [
            fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY,
            issue_document_use_case_js_1.IssueDocumentUseCase,
            find_fiscal_document_use_case_js_1.FindFiscalDocumentByIdUseCase,
            list_fiscal_documents_use_case_js_1.ListFiscalDocumentsUseCase,
        ],
    })
], BillingModule);
//# sourceMappingURL=billing.module.js.map