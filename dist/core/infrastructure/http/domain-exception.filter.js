"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomainExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const domain_exception_js_1 = require("../../domain/exceptions/domain-exception.js");
let DomainExceptionFilter = class DomainExceptionFilter {
    catch(exception, host) {
        const response = host.switchToHttp().getResponse();
        const status = statusFor(exception.code);
        response.status(status).json({
            statusCode: status,
            message: exception.message,
            error: exception.code,
        });
    }
};
exports.DomainExceptionFilter = DomainExceptionFilter;
exports.DomainExceptionFilter = DomainExceptionFilter = __decorate([
    (0, common_1.Catch)(domain_exception_js_1.DomainException)
], DomainExceptionFilter);
function statusFor(code) {
    if (code.endsWith('NOT_FOUND'))
        return common_1.HttpStatus.NOT_FOUND;
    if (code.endsWith('ALREADY_EXISTS') || code.endsWith('ALREADY_OPEN')) {
        return common_1.HttpStatus.CONFLICT;
    }
    if (code === 'INVALID_CREDENTIALS' || code === 'INVALID_TOKEN') {
        return common_1.HttpStatus.UNAUTHORIZED;
    }
    return common_1.HttpStatus.BAD_REQUEST;
}
//# sourceMappingURL=domain-exception.filter.js.map