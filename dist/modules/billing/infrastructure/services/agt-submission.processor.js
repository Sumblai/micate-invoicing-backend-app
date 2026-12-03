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
var AgtSubmissionProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgtSubmissionProcessor = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const check_document_status_use_case_js_1 = require("../../application/use-cases/check-document-status/check-document-status.use-case.js");
const submit_pending_documents_use_case_js_1 = require("../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js");
let AgtSubmissionProcessor = AgtSubmissionProcessor_1 = class AgtSubmissionProcessor {
    submitPending;
    checkStatus;
    logger = new common_1.Logger(AgtSubmissionProcessor_1.name);
    processing = false;
    constructor(submitPending, checkStatus) {
        this.submitPending = submitPending;
        this.checkStatus = checkStatus;
    }
    async process() {
        if (this.processing)
            return;
        this.processing = true;
        try {
            const submitted = await this.submitPending.execute();
            if (submitted.submitted > 0 || submitted.failed > 0) {
                this.logger.log(`AGT: ${submitted.submitted} submetidos, ${submitted.failed} em contingência`);
            }
            const status = await this.checkStatus.execute();
            if (status.validated > 0 || status.rejected > 0) {
                this.logger.log(`AGT: ${status.validated} validados, ${status.rejected} rejeitados`);
            }
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Processor AGT: ${message}`);
        }
        finally {
            this.processing = false;
        }
    }
};
exports.AgtSubmissionProcessor = AgtSubmissionProcessor;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AgtSubmissionProcessor.prototype, "process", null);
exports.AgtSubmissionProcessor = AgtSubmissionProcessor = AgtSubmissionProcessor_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [submit_pending_documents_use_case_js_1.SubmitPendingDocumentsUseCase,
        check_document_status_use_case_js_1.CheckDocumentStatusUseCase])
], AgtSubmissionProcessor);
//# sourceMappingURL=agt-submission.processor.js.map