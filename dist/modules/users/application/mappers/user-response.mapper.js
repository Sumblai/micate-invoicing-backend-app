"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserResponseMapper = void 0;
class UserResponseMapper {
    static toResponse(user) {
        const state = user.state;
        return {
            id: user.id,
            name: state.name,
            email: state.email.value,
            status: state.status,
            profileId: state.profileId,
            createdAt: state.createdAt,
            updatedAt: state.updatedAt,
        };
    }
    static toResponseList(users) {
        return users.map((user) => this.toResponse(user));
    }
}
exports.UserResponseMapper = UserResponseMapper;
//# sourceMappingURL=user-response.mapper.js.map