"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidCredentialsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InvalidCredentialsException extends domain_exception_js_1.DomainException {
    code = 'INVALID_CREDENTIALS';
    constructor() {
        super('Credenciais inválidas');
    }
}
exports.InvalidCredentialsException = InvalidCredentialsException;
//# sourceMappingURL=invalid-credentials.exception.js.map