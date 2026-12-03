"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditModule = void 0;
const common_1 = require("@nestjs/common");
const query_audit_use_case_js_1 = require("./application/use-cases/query-audit/query-audit.use-case.js");
const record_audit_use_case_js_1 = require("./application/use-cases/record-audit/record-audit.use-case.js");
const audit_repository_js_1 = require("./domain/repositories/audit.repository.js");
const audit_repository_impl_js_1 = require("./infrastructure/persistence/repositories/audit.repository.impl.js");
const audit_trail_handler_js_1 = require("./infrastructure/services/audit-trail.handler.js");
const audit_controller_js_1 = require("./presentation/http/controllers/audit.controller.js");
const audit_policy_js_1 = require("./presentation/http/policies/audit.policy.js");
let AuditModule = class AuditModule {
};
exports.AuditModule = AuditModule;
exports.AuditModule = AuditModule = __decorate([
    (0, common_1.Module)({
        controllers: [audit_controller_js_1.AuditController],
        providers: [
            record_audit_use_case_js_1.RecordAuditUseCase,
            query_audit_use_case_js_1.QueryAuditUseCase,
            audit_repository_impl_js_1.AuditRepositoryImpl,
            { provide: audit_repository_js_1.AUDIT_REPOSITORY, useExisting: audit_repository_impl_js_1.AuditRepositoryImpl },
            audit_trail_handler_js_1.AuditTrailHandler,
            audit_policy_js_1.AuditPolicy,
        ],
        exports: [record_audit_use_case_js_1.RecordAuditUseCase, query_audit_use_case_js_1.QueryAuditUseCase, audit_repository_js_1.AUDIT_REPOSITORY],
    })
], AuditModule);
//# sourceMappingURL=audit.module.js.map