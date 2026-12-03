"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditPersistenceMapper = void 0;
const audit_entry_entity_js_1 = require("../../../domain/entities/audit-entry.entity.js");
class AuditPersistenceMapper {
    static toDomain(row) {
        return audit_entry_entity_js_1.AuditEntry.rehydrate({
            companyId: row.companyId,
            userId: row.userId,
            action: row.action,
            resource: row.resource,
            details: (row.details ?? {}),
            createdAt: row.createdAt,
        }, row.id);
    }
}
exports.AuditPersistenceMapper = AuditPersistenceMapper;
//# sourceMappingURL=audit.persistence.mapper.js.map