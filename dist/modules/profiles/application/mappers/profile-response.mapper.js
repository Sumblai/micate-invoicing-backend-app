"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileResponseMapper = void 0;
class ProfileResponseMapper {
    static toResponse(profile) {
        return {
            id: profile.id,
            name: profile.name,
            description: profile.description,
            permissions: [...profile.permissions],
        };
    }
    static toResponseList(profiles) {
        return profiles.map((profile) => this.toResponse(profile));
    }
}
exports.ProfileResponseMapper = ProfileResponseMapper;
//# sourceMappingURL=profile-response.mapper.js.map