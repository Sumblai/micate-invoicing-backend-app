"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserPassword = exports.PASSWORD_MAX_LENGTH = exports.PASSWORD_MIN_LENGTH = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const invalid_user_exception_js_1 = require("../exceptions/invalid-user.exception.js");
exports.PASSWORD_MIN_LENGTH = 8;
exports.PASSWORD_MAX_LENGTH = 256;
class UserPassword extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim();
        if (value.length < exports.PASSWORD_MIN_LENGTH || value.length > exports.PASSWORD_MAX_LENGTH) {
            throw new invalid_user_exception_js_1.InvalidUserException(`A palavra-passe deve ter entre ${exports.PASSWORD_MIN_LENGTH} e ${exports.PASSWORD_MAX_LENGTH} caracteres`);
        }
        return new UserPassword(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.UserPassword = UserPassword;
//# sourceMappingURL=user-password.vo.js.map