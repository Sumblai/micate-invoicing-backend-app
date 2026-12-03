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
exports.RecordAuditUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const audit_entry_entity_js_1 = require("../../../domain/entities/audit-entry.entity.js");
const audit_repository_js_1 = require("../../../domain/repositories/audit.repository.js");
let RecordAuditUseCase = class RecordAuditUseCase {
    audit;
    ids;
    context;
    constructor(audit, ids, context) {
        this.audit = audit;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const entry = audit_entry_entity_js_1.AuditEntry.create({
            id: this.ids.generate(),
            companyId: input.companyId ?? null,
            userId: input.userId,
            action: input.action,
            resource: input.resource,
            details: input.details,
        });
        await this.audit.insert(entry);
    }
};
exports.RecordAuditUseCase = RecordAuditUseCase;
exports.RecordAuditUseCase = RecordAuditUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(audit_repository_js_1.AUDIT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, authentication_1.AuthenticationContext])
], RecordAuditUseCase);
//# sourceMappingURL=record-audit.use-case.js.map