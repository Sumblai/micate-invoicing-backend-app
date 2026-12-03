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
exports.UpdateUserUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_profile_by_id_use_case_js_1 = require("../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js");
const user_not_found_exception_js_1 = require("../../../domain/exceptions/user-not-found.exception.js");
const user_repository_js_1 = require("../../../domain/repositories/user.repository.js");
let UpdateUserUseCase = class UpdateUserUseCase {
    users;
    context;
    unitOfWork;
    outbox;
    findProfileById;
    constructor(users, context, unitOfWork, outbox, findProfileById) {
        this.users = users;
        this.context = context;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.findProfileById = findProfileById;
    }
    async execute(command) {
        const companyId = this.context.requireUser().companyId;
        const user = await this.users.findById(command.id, companyId);
        if (!user)
            throw new user_not_found_exception_js_1.UserNotFoundException(command.id);
        const { changes } = command;
        if (changes.name !== undefined)
            user.changeName(changes.name);
        if (changes.profileId !== undefined) {
            await this.findProfileById.execute(changes.profileId);
            user.changeProfile(changes.profileId);
        }
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.users.save(user, ctx);
            await this.outbox.record(user.pullDomainEvents(), ctx);
        });
        const updated = await this.users.findById(command.id, companyId);
        if (!updated)
            throw new user_not_found_exception_js_1.UserNotFoundException(command.id);
        return updated;
    }
};
exports.UpdateUserUseCase = UpdateUserUseCase;
exports.UpdateUserUseCase = UpdateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_js_1.USER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, authentication_1.AuthenticationContext, Object, Object, find_profile_by_id_use_case_js_1.FindProfileByIdUseCase])
], UpdateUserUseCase);
//# sourceMappingURL=update-user.use-case.js.map