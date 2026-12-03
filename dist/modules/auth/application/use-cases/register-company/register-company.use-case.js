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
exports.RegisterCompanyUseCase = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const index_js_1 = require("../../../../company/index.js");
const index_js_2 = require("../../../../profiles/index.js");
const index_js_3 = require("../../../../users/index.js");
let RegisterCompanyUseCase = class RegisterCompanyUseCase {
    companies;
    users;
    profiles;
    passwordHasher;
    userDomainService;
    unitOfWork;
    outbox;
    ids;
    constructor(companies, users, profiles, passwordHasher, userDomainService, unitOfWork, outbox, ids) {
        this.companies = companies;
        this.users = users;
        this.profiles = profiles;
        this.passwordHasher = passwordHasher;
        this.userDomainService = userDomainService;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
    }
    async execute(input) {
        const companyId = this.ids.generate();
        const { email, password } = this.userDomainService.validateCredentials({
            email: input.admin.email,
            password: input.admin.password,
        });
        const existing = await this.users.findByEmail(email.value);
        if (existing) {
            throw new Error('Já existe um utilizador com este email');
        }
        const company = index_js_1.Company.create({ id: companyId, ...input.company });
        const existingProfile = await this.profiles.findByName('Administrador');
        const profile = existingProfile ??
            index_js_2.Profile.create({
                id: this.ids.generate(),
                name: 'Administrador',
                description: 'Acesso total ao sistema',
                permissions: ['*'],
            });
        const admin = index_js_3.User.create({
            id: this.ids.generate(),
            companyId,
            name: input.admin.name,
            email: email.value,
            passwordHash: await this.passwordHasher.hash(password.value),
            profileId: profile.id,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.companies.save(company, ctx);
            if (!existingProfile) {
                await this.profiles.save(profile);
            }
            await this.users.save(admin, ctx);
            await this.outbox.record([...company.pullDomainEvents(), ...admin.pullDomainEvents()], ctx);
        });
        return { companyId };
    }
};
exports.RegisterCompanyUseCase = RegisterCompanyUseCase;
exports.RegisterCompanyUseCase = RegisterCompanyUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(index_js_1.COMPANY_REPOSITORY)),
    __param(1, (0, common_1.Inject)(index_js_3.USER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(index_js_2.PROFILE_REPOSITORY)),
    __param(5, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(6, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(7, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, authentication_1.PasswordHasher,
        index_js_3.UserDomainService, Object, Object, Object])
], RegisterCompanyUseCase);
//# sourceMappingURL=register-company.use-case.js.map