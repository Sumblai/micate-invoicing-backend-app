"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidUserException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InvalidUserException extends domain_exception_js_1.DomainException {
    code = 'INVALID_USER';
    constructor(message) {
        super(message);
    }
}
exports.InvalidUserException = InvalidUserException;
//# sourceMappingURL=invalid-user.exception.js.map