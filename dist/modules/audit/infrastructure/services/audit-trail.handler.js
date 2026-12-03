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
var AuditTrailHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditTrailHandler = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const record_audit_use_case_js_1 = require("../../application/use-cases/record-audit/record-audit.use-case.js");
let AuditTrailHandler = AuditTrailHandler_1 = class AuditTrailHandler {
    recordAudit;
    logger = new common_1.Logger(AuditTrailHandler_1.name);
    constructor(recordAudit) {
        this.recordAudit = recordAudit;
    }
    onUserCreated(event) {
        this.record(event);
    }
    onUserUpdated(event) {
        this.record(event);
    }
    onPasswordChanged(event) {
        this.record(event);
    }
    onCompanyConfigured(event) {
        this.record(event);
    }
    onProductCreated(event) {
        this.record(event);
    }
    onProductUpdated(event) {
        this.record(event);
    }
    onStockMovementRegistered(event) {
        this.record(event);
    }
    onStockLevelChanged(event) {
        this.record(event);
    }
    onLowStockDetected(event) {
        this.record(event);
    }
    onSaleRegistered(event) {
        this.record(event);
    }
    onSaleCancelled(event) {
        this.record(event);
    }
    onEstablishmentCreated(event) {
        this.record(event);
    }
    onEstablishmentUpdated(event) {
        this.record(event);
    }
    record(event) {
        void this.recordAudit
            .execute({
            companyId: event.payload?.companyId ?? null,
            userId: event.aggregateType === 'User' ? event.aggregateId : null,
            action: event.eventName,
            resource: event.aggregateType,
            details: {
                eventId: event.eventId,
                aggregateId: event.aggregateId,
                payload: event.payload,
            },
        })
            .catch((error) => {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.error(`Falha ao registar auditoria: ${message}`);
        });
    }
};
exports.AuditTrailHandler = AuditTrailHandler;
__decorate([
    (0, event_emitter_1.OnEvent)('UserCreated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onUserCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('UserUpdated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onUserUpdated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('PasswordChanged'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onPasswordChanged", null);
__decorate([
    (0, event_emitter_1.OnEvent)('CompanyConfigured'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onCompanyConfigured", null);
__decorate([
    (0, event_emitter_1.OnEvent)('ProductCreated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onProductCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('ProductUpdated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onProductUpdated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('StockMovementRegistered'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onStockMovementRegistered", null);
__decorate([
    (0, event_emitter_1.OnEvent)('StockLevelChanged'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onStockLevelChanged", null);
__decorate([
    (0, event_emitter_1.OnEvent)('LowStockDetected'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onLowStockDetected", null);
__decorate([
    (0, event_emitter_1.OnEvent)('SaleRegistered'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onSaleRegistered", null);
__decorate([
    (0, event_emitter_1.OnEvent)('SaleCancelled'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onSaleCancelled", null);
__decorate([
    (0, event_emitter_1.OnEvent)('EstablishmentCreated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onEstablishmentCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('EstablishmentUpdated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuditTrailHandler.prototype, "onEstablishmentUpdated", null);
exports.AuditTrailHandler = AuditTrailHandler = AuditTrailHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [record_audit_use_case_js_1.RecordAuditUseCase])
], AuditTrailHandler);
//# sourceMappingURL=audit-trail.handler.js.map