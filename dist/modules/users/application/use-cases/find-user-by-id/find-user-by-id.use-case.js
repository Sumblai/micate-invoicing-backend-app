"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FindUserByIdUseCase = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const user_not_found_exception_js_1 = require("../../../domain/exceptions/user-not-found.exception.js");
const user_repository_js_1 = require("../../../domain/repositories/user.repository.js");
let FindUserByIdUseCase = class FindUserByIdUseCase {
    users;
    context;
    constructor(users, context) {
        this.users = users;
        this.context = context;
    }
    async execute(id) {
        const companyId = this.context.requireUser().companyId;
        const user = await this.users.findById(id, companyId);
        if (!user)
            throw new user_not_found_exception_js_1.UserNotFoundException(id);
        return user;
    }
};
exports.FindUserByIdUseCase = FindUserByIdUseCase;
exports.FindUserByIdUseCase = FindUserByIdUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_js_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object, authentication_1.AuthenticationContext])
], FindUserByIdUseCase);
//# sourceMappingURL=find-user-by-id.use-case.js.map