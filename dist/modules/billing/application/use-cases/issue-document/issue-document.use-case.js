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
exports.IssueDocumentUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const clock_port_js_1 = require("../../../../../core/application/ports/clock.port.js");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_company_use_case_js_1 = require("../../../../company/application/use-cases/find-company/find-company.use-case.js");
const find_sale_by_id_use_case_js_1 = require("../../../../sales/application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js");
const payment_method_enum_js_1 = require("../../../../sales/domain/enums/payment-method.enum.js");
const invalid_sale_exception_js_1 = require("../../../../sales/domain/exceptions/invalid-sale.exception.js");
const agt_gateway_interface_js_1 = require("../../interfaces/agt-gateway.interface.js");
const generator_ports_interface_js_1 = require("../../interfaces/generator-ports.interface.js");
const fiscal_document_entity_js_1 = require("../../../domain/entities/fiscal-document.entity.js");
const document_type_enum_js_1 = require("../../../domain/enums/document-type.enum.js");
const agt_communication_blocked_exception_js_1 = require("../../../domain/exceptions/agt-communication-blocked.exception.js");
const fiscal_series_not_found_exception_js_1 = require("../../../domain/exceptions/fiscal-series-not-found.exception.js");
const invalid_fiscal_document_exception_js_1 = require("../../../domain/exceptions/invalid-fiscal-document.exception.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
const document_hash_service_js_1 = require("../../../domain/services/document-hash.service.js");
const tax_calculator_domain_service_js_1 = require("../../../domain/services/tax-calculator.domain.service.js");
const BATCH_CONTINGENCY_WINDOW_MS = 60 * 24 * 60 * 60 * 1000;
let IssueDocumentUseCase = class IssueDocumentUseCase {
    documents;
    series;
    signer;
    agt;
    unitOfWork;
    outbox;
    ids;
    clock;
    context;
    taxCalculator;
    documentHash;
    findCompany;
    findSaleById;
    constructor(documents, series, signer, agt, unitOfWork, outbox, ids, clock, context, taxCalculator, documentHash, findCompany, findSaleById) {
        this.documents = documents;
        this.series = series;
        this.signer = signer;
        this.agt = agt;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.clock = clock;
        this.context = context;
        this.taxCalculator = taxCalculator;
        this.documentHash = documentHash;
        this.findCompany = findCompany;
        this.findSaleById = findSaleById;
    }
    async execute(input) {
        this.ensureAgtNotBlocked();
        const companyId = input.companyId ?? this.context.requireUser().companyId;
        const company = await this.findCompany.execute(companyId);
        const documentType = input.documentType;
        let lines;
        let saleId = null;
        let customerTaxID = input.customer?.taxID ?? '999999999';
        let customerCountry = input.customer?.country ?? 'AO';
        let customerName = input.customer?.name ?? 'Consumidor Final';
        if (input.saleId) {
            const sale = await this.findSaleById.execute({
                id: input.saleId,
                companyId,
            });
            if (sale.state.status === payment_method_enum_js_1.SaleStatus.CANCELLED) {
                throw new invalid_sale_exception_js_1.InvalidSaleException('Não é possível emitir sobre uma venda cancelada');
            }
            saleId = sale.id;
            lines = sale.state.lines.map((line) => ({
                productCode: line.productCode,
                description: line.description,
                quantity: line.quantity.value,
                unitPrice: line.unitPrice.value,
                discountAmount: round2(line.unitPrice.value *
                    line.quantity.value *
                    (line.discountPercentage.value / 100)),
            }));
        }
        else {
            if (!input.lines || input.lines.length === 0) {
                throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException('O documento tem de ter pelo menos uma linha');
            }
            lines = input.lines;
        }
        const taxLines = lines.map((line) => ({
            quantity: line.quantity,
            unitPrice: line.unitPrice,
            discountAmount: line.discountAmount,
            taxPercentage: line.taxPercentage,
            taxExemptionCode: line.taxExemptionCode,
            taxExemptionReason: line.taxExemptionReason,
        }));
        const totals = this.taxCalculator.calculate(taxLines);
        const establishmentNumber = input.establishmentNumber ?? '1';
        let document;
        for (let attempt = 1;; attempt++) {
            const fiscalSeries = await this.series.findActiveByType(company.id, documentType, false);
            if (!fiscalSeries) {
                throw new fiscal_series_not_found_exception_js_1.FiscalSeriesNotFoundException(documentType);
            }
            const { documentNo } = fiscalSeries.allocateDocumentNo();
            const documentDate = this.clock.now();
            const signature = await this.signer.signDocument({
                documentNo: documentNo.value,
                taxRegistrationNumber: company.state.vatNumber.value,
                documentType,
                documentDate: documentDate.toISOString().slice(0, 10),
                customerTaxID,
                customerCountry,
                companyName: customerName,
                documentTotals: {
                    taxPayable: totals.taxPayable.toFixed(2),
                    netTotal: totals.netTotal.toFixed(2),
                    grossTotal: totals.grossTotal.toFixed(2),
                },
            });
            const previousHash = await this.documents.findLatestHash(companyId);
            const hash = this.documentHash.compute({
                documentNo: documentNo.value,
                taxRegistrationNumber: company.state.vatNumber.value,
                documentType,
                documentDate: documentDate.toISOString(),
                customerTaxID,
                customerCountry,
                companyName: customerName,
                netTotal: totals.netTotal,
                taxPayable: totals.taxPayable,
                grossTotal: totals.grossTotal,
            }, previousHash);
            document = fiscal_document_entity_js_1.FiscalDocument.issue({
                id: this.ids.generate(),
                seriesId: fiscalSeries.id,
                documentType,
                documentNo,
                saleId,
                companyId: company.id,
                establishmentNumber,
                customerTaxID,
                customerCountry,
                customerName,
                documentDate,
                lines: totals.lines.map((line, index) => ({
                    lineNumber: index + 1,
                    productCode: lines[index].productCode,
                    description: lines[index].description,
                    quantity: line.quantity,
                    unitPrice: line.unitPrice,
                    taxType: 'IVA',
                    taxPercentage: line.taxPercentage,
                    taxExemptionCode: line.taxExemptionCode,
                    taxExemptionReason: line.taxExemptionReason,
                    discountAmount: line.discountAmount,
                    netAmount: line.netAmount,
                    taxAmount: line.taxAmount,
                })),
                netTotal: totals.netTotal,
                taxPayable: totals.taxPayable,
                grossTotal: totals.grossTotal,
                reason: input.reason ?? null,
                referenceDocumentNo: input.referenceDocumentNo ?? null,
                previousHash,
                hash,
                jwsDocumentSignature: signature,
                issuanceMode: document_type_enum_js_1.IssuanceMode.NORMAL,
            });
            try {
                await this.unitOfWork.runInTransaction(async (ctx) => {
                    await this.documents.save(document, ctx);
                    await this.series.save(fiscalSeries, ctx);
                    await this.outbox.record(document.pullDomainEvents(), ctx);
                });
                break;
            }
            catch (error) {
                if (attempt < 3 && isDocumentNoConflict(error))
                    continue;
                throw error;
            }
        }
        return document;
    }
    ensureAgtNotBlocked() {
        const last = this.agt.lastSuccessfulContact();
        if (!last)
            return;
        if (this.clock.now().getTime() - last.getTime() > BATCH_CONTINGENCY_WINDOW_MS) {
            throw new agt_communication_blocked_exception_js_1.AgtCommunicationBlockedException();
        }
    }
};
exports.IssueDocumentUseCase = IssueDocumentUseCase;
exports.IssueDocumentUseCase = IssueDocumentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_SERIES_REPOSITORY)),
    __param(2, (0, common_1.Inject)(generator_ports_interface_js_1.DOCUMENT_SIGNER)),
    __param(3, (0, common_1.Inject)(agt_gateway_interface_js_1.AGT_GATEWAY)),
    __param(4, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(5, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(6, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __param(7, (0, common_1.Inject)(clock_port_js_1.CLOCK_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object, Object, Object, authentication_1.AuthenticationContext,
        tax_calculator_domain_service_js_1.TaxCalculatorService,
        document_hash_service_js_1.DocumentHashService,
        find_company_use_case_js_1.FindCompanyUseCase,
        find_sale_by_id_use_case_js_1.FindSaleByIdUseCase])
], IssueDocumentUseCase);
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
function isDocumentNoConflict(error) {
    const candidate = error;
    return (candidate?.code === 'P2002' &&
        typeof candidate?.meta?.constraint === 'string' &&
        candidate.meta.constraint.includes('document_no'));
}
//# sourceMappingURL=issue-document.use-case.js.map