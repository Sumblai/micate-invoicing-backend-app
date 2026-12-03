"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class UserNotFoundException extends domain_exception_js_1.DomainException {
    code = 'USER_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Utilizador não encontrado: ${identifier}`
            : 'Utilizador não encontrado');
    }
}
exports.UserNotFoundException = UserNotFoundException;
//# sourceMappingURL=user-not-found.exception.js.map