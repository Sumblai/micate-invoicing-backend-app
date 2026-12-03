"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDomainService = void 0;
const common_1 = require("@nestjs/common");
const user_email_vo_js_1 = require("../value-objects/user-email.vo.js");
const user_password_vo_js_1 = require("../value-objects/user-password.vo.js");
let UserDomainService = class UserDomainService {
    validateCredentials(input) {
        return {
            email: user_email_vo_js_1.UserEmail.create(input.email),
            password: user_password_vo_js_1.UserPassword.create(input.password),
        };
    }
};
exports.UserDomainService = UserDomainService;
exports.UserDomainService = UserDomainService = __decorate([
    (0, common_1.Injectable)()
], UserDomainService);
//# sourceMappingURL=user-domain.service.js.map