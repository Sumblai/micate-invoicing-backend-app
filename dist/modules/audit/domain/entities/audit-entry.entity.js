"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditEntry = void 0;
class AuditEntry {
    props;
    _id;
    constructor(props, _id) {
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new AuditEntry({
            companyId: input.companyId ?? null,
            userId: input.userId,
            action: input.action,
            resource: input.resource,
            details: input.details ?? {},
            createdAt: input.createdAt ?? new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new AuditEntry(props, id);
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.AuditEntry = AuditEntry;
//# sourceMappingURL=audit-entry.entity.js.map