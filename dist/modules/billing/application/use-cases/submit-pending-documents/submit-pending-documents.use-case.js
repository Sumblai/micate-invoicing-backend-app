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
var SubmitPendingDocumentsUseCase_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubmitPendingDocumentsUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const agt_gateway_interface_js_1 = require("../../interfaces/agt-gateway.interface.js");
const generator_ports_interface_js_1 = require("../../interfaces/generator-ports.interface.js");
const document_type_enum_js_1 = require("../../../domain/enums/document-type.enum.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
let SubmitPendingDocumentsUseCase = SubmitPendingDocumentsUseCase_1 = class SubmitPendingDocumentsUseCase {
    documents;
    signer;
    agt;
    unitOfWork;
    outbox;
    context;
    logger = new common_1.Logger(SubmitPendingDocumentsUseCase_1.name);
    constructor(documents, signer, agt, unitOfWork, outbox, context) {
        this.documents = documents;
        this.signer = signer;
        this.agt = agt;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.context = context;
    }
    async execute() {
        const pending = await this.documents.findByAgtStatus(document_type_enum_js_1.AgtDocumentStatus.PENDING, 30);
        if (pending.length === 0)
            return { submitted: 0, failed: 0 };
        let submitted = 0;
        let failed = 0;
        for (const document of pending) {
            const state = document.state;
            try {
                const submissionUuid = randomUuid();
                const requestSignature = await this.signer.signRequest({
                    taxRegistrationNumber: state.companyId,
                    documentNo: state.documentNo.value,
                });
                const result = await this.agt.registerDocuments({
                    schemaVersion: '1.2',
                    submissionUuid,
                    taxRegistrationNumber: state.companyId,
                    submissionTimeStamp: new Date().toISOString(),
                    jwsSignature: requestSignature,
                    numberOfEntries: 1,
                    documents: [
                        {
                            documentNo: state.documentNo.value,
                            documentStatus: state.documentStatus,
                            jwsDocumentSignature: state.jwsDocumentSignature,
                            documentDate: state.documentDate.toISOString().slice(0, 10),
                            documentType: state.documentType,
                            customerTaxID: state.customerTaxID,
                            customerCountry: state.customerCountry,
                            companyName: state.customerName,
                            documentTotals: {
                                netTotal: state.netTotal.toFixed(2),
                                taxPayable: state.taxPayable.toFixed(2),
                                grossTotal: state.grossTotal.toFixed(2),
                            },
                        },
                    ],
                });
                document.markSubmitted(submissionUuid, result.requestID);
                submitted += 1;
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                document.markSubmissionFailed(message);
                failed += 1;
                this.logger.warn(`Falha ao submeter ${state.documentNo.value}: ${message} — contingência`);
            }
        }
        await this.unitOfWork.runInTransaction(async (ctx) => {
            for (const document of pending) {
                await this.documents.save(document, ctx);
                await this.outbox.record(document.pullDomainEvents(), ctx);
            }
        });
        return { submitted, failed };
    }
};
exports.SubmitPendingDocumentsUseCase = SubmitPendingDocumentsUseCase;
exports.SubmitPendingDocumentsUseCase = SubmitPendingDocumentsUseCase = SubmitPendingDocumentsUseCase_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(generator_ports_interface_js_1.DOCUMENT_SIGNER)),
    __param(2, (0, common_1.Inject)(agt_gateway_interface_js_1.AGT_GATEWAY)),
    __param(3, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(4, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, authentication_1.AuthenticationContext])
], SubmitPendingDocumentsUseCase);
function randomUuid() {
    return globalThis.crypto.randomUUID();
}
//# sourceMappingURL=submit-pending-documents.use-case.js.map