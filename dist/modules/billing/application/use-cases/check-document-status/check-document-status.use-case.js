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
var CheckDocumentStatusUseCase_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckDocumentStatusUseCase = void 0;
const common_1 = require("@nestjs/common");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const agt_gateway_interface_js_1 = require("../../interfaces/agt-gateway.interface.js");
const document_type_enum_js_1 = require("../../../domain/enums/document-type.enum.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
let CheckDocumentStatusUseCase = CheckDocumentStatusUseCase_1 = class CheckDocumentStatusUseCase {
    documents;
    agt;
    unitOfWork;
    outbox;
    logger = new common_1.Logger(CheckDocumentStatusUseCase_1.name);
    constructor(documents, agt, unitOfWork, outbox) {
        this.documents = documents;
        this.agt = agt;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
    }
    async execute() {
        const submitted = await this.documents.findByAgtStatus(document_type_enum_js_1.AgtDocumentStatus.SUBMITTED, 50);
        let validated = 0;
        let rejected = 0;
        let pending = 0;
        for (const document of submitted) {
            const state = document.state;
            if (!state.requestId || !state.submissionUuid)
                continue;
            try {
                const result = await this.agt.getStatus(state.requestId, state.submissionUuid);
                if (result.status === 'PROCESSING') {
                    pending += 1;
                    continue;
                }
                document.markValidationResult(result.status, result.error);
                if (result.status === 'I')
                    rejected += 1;
                else
                    validated += 1;
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                this.logger.warn(`Falha ao consultar estado de ${state.documentNo.value}: ${message}`);
                pending += 1;
            }
        }
        await this.unitOfWork.runInTransaction(async (ctx) => {
            for (const document of submitted) {
                await this.documents.save(document, ctx);
                await this.outbox.record(document.pullDomainEvents(), ctx);
            }
        });
        return { checked: submitted.length, validated, rejected, pending };
    }
};
exports.CheckDocumentStatusUseCase = CheckDocumentStatusUseCase;
exports.CheckDocumentStatusUseCase = CheckDocumentStatusUseCase = CheckDocumentStatusUseCase_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(agt_gateway_interface_js_1.AGT_GATEWAY)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], CheckDocumentStatusUseCase);
//# sourceMappingURL=check-document-status.use-case.js.map