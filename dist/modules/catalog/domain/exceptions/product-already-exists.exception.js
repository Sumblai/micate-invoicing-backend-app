"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductAlreadyExistsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class ProductAlreadyExistsException extends domain_exception_js_1.DomainException {
    code = 'PRODUCT_ALREADY_EXISTS';
    constructor(field, value) {
        super(`Já existe um produto com ${field} "${value}"`);
    }
}
exports.ProductAlreadyExistsException = ProductAlreadyExistsException;
//# sourceMappingURL=product-already-exists.exception.js.map