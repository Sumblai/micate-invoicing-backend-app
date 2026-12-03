"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordResetToken = exports.RESET_TOKEN_TTL_MS = void 0;
const node_crypto_1 = require("node:crypto");
exports.RESET_TOKEN_TTL_MS = 30 * 60 * 1000;
class PasswordResetToken {
    props;
    _id;
    constructor(props, _id) {
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        const rawToken = (0, node_crypto_1.randomBytes)(32).toString('base64url');
        return {
            rawToken,
            token: new PasswordResetToken({
                userId: input.userId,
                tokenHash: PasswordResetToken.hashRaw(rawToken),
                expiresAt: new Date(input.now.getTime() + (input.ttlMs ?? exports.RESET_TOKEN_TTL_MS)),
                usedAt: null,
            }, input.id),
        };
    }
    static rehydrate(props, id) {
        return new PasswordResetToken(props, id);
    }
    static hashRaw(rawToken) {
        return (0, node_crypto_1.createHash)('sha256').update(rawToken).digest('hex');
    }
    isValid(now) {
        return this.props.usedAt === null && this.props.expiresAt > now;
    }
    markUsed(now) {
        this.props.usedAt = now;
    }
    get id() {
        return this._id;
    }
    get userId() {
        return this.props.userId;
    }
    get tokenHash() {
        return this.props.tokenHash;
    }
    get state() {
        return this.props;
    }
}
exports.PasswordResetToken = PasswordResetToken;
//# sourceMappingURL=password-reset-token.entity.js.map