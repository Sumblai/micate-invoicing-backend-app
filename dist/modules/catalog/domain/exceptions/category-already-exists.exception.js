"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryAlreadyExistsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class CategoryAlreadyExistsException extends domain_exception_js_1.DomainException {
    code = 'CATEGORY_ALREADY_EXISTS';
    constructor(name) {
        super(`Já existe uma categoria com o nome "${name}"`);
    }
}
exports.CategoryAlreadyExistsException = CategoryAlreadyExistsException;
//# sourceMappingURL=category-already-exists.exception.js.map