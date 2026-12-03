"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class CategoryNotFoundException extends domain_exception_js_1.DomainException {
    code = 'CATEGORY_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Categoria não encontrada: ${identifier}`
            : 'Categoria não encontrada');
    }
}
exports.CategoryNotFoundException = CategoryNotFoundException;
//# sourceMappingURL=category-not-found.exception.js.map