"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserAlreadyExistsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class UserAlreadyExistsException extends domain_exception_js_1.DomainException {
    code = 'USER_ALREADY_EXISTS';
    constructor(email) {
        super(`Já existe um utilizador com o email "${email}"`);
    }
}
exports.UserAlreadyExistsException = UserAlreadyExistsException;
//# sourceMappingURL=user-already-exists.exception.js.map