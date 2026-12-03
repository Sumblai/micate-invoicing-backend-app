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
exports.CreateUserUseCase = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_profile_by_id_use_case_js_1 = require("../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js");
const user_domain_service_js_1 = require("../../../domain/services/user-domain.service.js");
const user_entity_js_1 = require("../../../domain/entities/user.entity.js");
const user_already_exists_exception_js_1 = require("../../../domain/exceptions/user-already-exists.exception.js");
const user_repository_js_1 = require("../../../domain/repositories/user.repository.js");
const password_hasher_interface_js_1 = require("../../interfaces/password-hasher.interface.js");
let CreateUserUseCase = class CreateUserUseCase {
    users;
    passwordHasher;
    unitOfWork;
    outbox;
    ids;
    userDomainService;
    findProfileById;
    context;
    constructor(users, passwordHasher, unitOfWork, outbox, ids, userDomainService, findProfileById, context) {
        this.users = users;
        this.passwordHasher = passwordHasher;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.userDomainService = userDomainService;
        this.findProfileById = findProfileById;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const email = input.email.toLowerCase().trim();
        const existing = await this.users.findByEmail(email);
        if (existing) {
            throw new user_already_exists_exception_js_1.UserAlreadyExistsException(email);
        }
        await this.findProfileById.execute(input.profileId);
        const passwordHash = await this.passwordHasher.hash(input.password);
        const user = user_entity_js_1.User.create({
            id: this.ids.generate(),
            companyId,
            name: input.name,
            email,
            passwordHash,
            profileId: input.profileId,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.users.save(user, ctx);
            await this.outbox.record(user.pullDomainEvents(), ctx);
        });
        return user;
    }
};
exports.CreateUserUseCase = CreateUserUseCase;
exports.CreateUserUseCase = CreateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_js_1.USER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(password_hasher_interface_js_1.PASSWORD_HASHER_PORT)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(4, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, user_domain_service_js_1.UserDomainService,
        find_profile_by_id_use_case_js_1.FindProfileByIdUseCase,
        authentication_1.AuthenticationContext])
], CreateUserUseCase);
//# sourceMappingURL=create-user.use-case.js.map