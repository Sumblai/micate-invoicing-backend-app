"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthResponseMapper = void 0;
class AuthResponseMapper {
    static toUserResponse(user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            active: user.active,
            profile: {
                id: user.profile.id,
                name: user.profile.name,
                permissions: [...user.profile.permissions],
            },
        };
    }
}
exports.AuthResponseMapper = AuthResponseMapper;
//# sourceMappingURL=auth-response.mapper.js.map