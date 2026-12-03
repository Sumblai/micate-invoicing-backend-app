"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditResponseMapper = void 0;
class AuditResponseMapper {
    static toResponse(entry) {
        const state = entry.state;
        return {
            id: entry.id,
            userId: state.userId,
            action: state.action,
            resource: state.resource,
            details: state.details,
            createdAt: state.createdAt,
        };
    }
    static toResponseList(entries) {
        return entries.map((entry) => this.toResponse(entry));
    }
}
exports.AuditResponseMapper = AuditResponseMapper;
//# sourceMappingURL=audit-response.mapper.js.map