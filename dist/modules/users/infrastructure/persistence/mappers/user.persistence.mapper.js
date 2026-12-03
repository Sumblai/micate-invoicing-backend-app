"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserPersistenceMapper = void 0;
const user_entity_js_1 = require("../../../domain/entities/user.entity.js");
const user_status_enum_js_1 = require("../../../domain/enums/user-status.enum.js");
const user_email_vo_js_1 = require("../../../domain/value-objects/user-email.vo.js");
function toStringArray(value) {
    return Array.isArray(value) ? value : [];
}
class UserPersistenceMapper {
    static toDomain(row) {
        return user_entity_js_1.User.rehydrate({
            companyId: row.companyId,
            name: row.name,
            email: user_email_vo_js_1.UserEmail.create(row.email),
            passwordHash: row.passwordHash,
            profileId: row.profileId,
            status: row.active ? user_status_enum_js_1.UserStatus.ACTIVE : user_status_enum_js_1.UserStatus.INACTIVE,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        }, row.id);
    }
    static toPersistence(user) {
        const state = user.state;
        return {
            companyId: state.companyId,
            name: state.name,
            email: state.email.value,
            passwordHash: state.passwordHash,
            profileId: state.profileId,
            active: state.status === user_status_enum_js_1.UserStatus.ACTIVE,
            updatedAt: state.updatedAt,
        };
    }
    static toAuthUser(row) {
        return {
            id: row.id,
            companyId: row.companyId,
            name: row.name,
            email: row.email,
            active: row.active,
            profile: {
                id: row.profile.id,
                name: row.profile.name,
                permissions: toStringArray(row.profile.permissions),
            },
        };
    }
}
exports.UserPersistenceMapper = UserPersistenceMapper;
//# sourceMappingURL=user.persistence.mapper.js.map