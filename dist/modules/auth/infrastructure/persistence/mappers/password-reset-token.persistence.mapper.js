"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordResetTokenPersistenceMapper = void 0;
const password_reset_token_entity_js_1 = require("../../../domain/entities/password-reset-token.entity.js");
class PasswordResetTokenPersistenceMapper {
    static toDomain(row) {
        return password_reset_token_entity_js_1.PasswordResetToken.rehydrate({
            userId: row.userId,
            tokenHash: row.tokenHash,
            expiresAt: row.expiresAt,
            usedAt: row.usedAt,
        }, row.id);
    }
    static toPersistence(token) {
        const state = token.state;
        return {
            userId: state.userId,
            tokenHash: state.tokenHash,
            expiresAt: state.expiresAt,
            usedAt: state.usedAt,
        };
    }
}
exports.PasswordResetTokenPersistenceMapper = PasswordResetTokenPersistenceMapper;
//# sourceMappingURL=password-reset-token.persistence.mapper.js.map