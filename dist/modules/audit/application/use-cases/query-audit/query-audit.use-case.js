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
exports.QueryAuditUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const audit_repository_js_1 = require("../../../domain/repositories/audit.repository.js");
let QueryAuditUseCase = class QueryAuditUseCase {
    audit;
    context;
    constructor(audit, context) {
        this.audit = audit;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const offset = (input.page - 1) * input.limit;
        const [items, total] = await Promise.all([
            this.audit.findRecent(companyId, input.limit, offset),
            this.audit.count(companyId),
        ]);
        return { items, total, page: input.page, limit: input.limit };
    }
};
exports.QueryAuditUseCase = QueryAuditUseCase;
exports.QueryAuditUseCase = QueryAuditUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(audit_repository_js_1.AUDIT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, authentication_1.AuthenticationContext])
], QueryAuditUseCase);
//# sourceMappingURL=query-audit.use-case.js.map