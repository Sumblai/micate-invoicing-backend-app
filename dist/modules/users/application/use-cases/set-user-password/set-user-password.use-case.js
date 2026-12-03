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
exports.SetUserPasswordUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const user_password_vo_js_1 = require("../../../domain/value-objects/user-password.vo.js");
const user_not_found_exception_js_1 = require("../../../domain/exceptions/user-not-found.exception.js");
const user_repository_js_1 = require("../../../domain/repositories/user.repository.js");
const password_hasher_interface_js_1 = require("../../interfaces/password-hasher.interface.js");
let SetUserPasswordUseCase = class SetUserPasswordUseCase {
    users;
    context;
    passwordHasher;
    unitOfWork;
    outbox;
    constructor(users, context, passwordHasher, unitOfWork, outbox) {
        this.users = users;
        this.context = context;
        this.passwordHasher = passwordHasher;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const user = await this.users.findById(input.userId, companyId);
        if (!user)
            throw new user_not_found_exception_js_1.UserNotFoundException(input.userId);
        const password = user_password_vo_js_1.UserPassword.create(input.password);
        user.changePassword(await this.passwordHasher.hash(password.value), 'admin');
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.users.save(user, ctx);
            await this.outbox.record(user.pullDomainEvents(), ctx);
        });
    }
};
exports.SetUserPasswordUseCase = SetUserPasswordUseCase;
exports.SetUserPasswordUseCase = SetUserPasswordUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_js_1.USER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(password_hasher_interface_js_1.PASSWORD_HASHER_PORT)),
    __param(3, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(4, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, authentication_1.AuthenticationContext, Object, Object, Object])
], SetUserPasswordUseCase);
//# sourceMappingURL=set-user-password.use-case.js.map