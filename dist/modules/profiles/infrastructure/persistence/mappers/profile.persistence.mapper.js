"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilePersistenceMapper = void 0;
const profile_entity_js_1 = require("../../../domain/entities/profile.entity.js");
const profile_name_vo_js_1 = require("../../../domain/value-objects/profile-name.vo.js");
function toStringArray(value) {
    return Array.isArray(value) ? value : [];
}
class ProfilePersistenceMapper {
    static toDomain(row) {
        return profile_entity_js_1.Profile.rehydrate({
            name: profile_name_vo_js_1.ProfileName.create(row.name),
            description: row.description,
            permissions: toStringArray(row.permissions),
        }, row.id);
    }
    static toPersistence(profile) {
        return {
            name: profile.name,
            description: profile.description,
            permissions: [...profile.permissions],
        };
    }
}
exports.ProfilePersistenceMapper = ProfilePersistenceMapper;
//# sourceMappingURL=profile.persistence.mapper.js.map