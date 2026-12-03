"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class ProductNotFoundException extends domain_exception_js_1.DomainException {
    code = 'PRODUCT_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Produto não encontrado: ${identifier}`
            : 'Produto não encontrado');
    }
}
exports.ProductNotFoundException = ProductNotFoundException;
//# sourceMappingURL=product-not-found.exception.js.map