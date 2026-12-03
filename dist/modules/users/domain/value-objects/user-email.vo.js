"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserEmail = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
class UserEmail extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim().toLowerCase();
        if (!EMAIL_PATTERN.test(value)) {
            throw new Error(`Email inválido: "${raw}"`);
        }
        return new UserEmail(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.UserEmail = UserEmail;
//# sourceMappingURL=user-email.vo.js.map