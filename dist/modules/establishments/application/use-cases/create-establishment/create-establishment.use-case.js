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
exports.CreateEstablishmentUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_company_use_case_js_1 = require("../../../../company/application/use-cases/find-company/find-company.use-case.js");
const establishment_entity_js_1 = require("../../../domain/entities/establishment.entity.js");
const establishment_already_exists_exception_js_1 = require("../../../domain/exceptions/establishment-already-exists.exception.js");
const establishment_not_found_exception_js_1 = require("../../../domain/exceptions/establishment-not-found.exception.js");
const establishment_repository_js_1 = require("../../../domain/repositories/establishment.repository.js");
let CreateEstablishmentUseCase = class CreateEstablishmentUseCase {
    establishments;
    unitOfWork;
    outbox;
    ids;
    findCompany;
    context;
    constructor(establishments, unitOfWork, outbox, ids, findCompany, context) {
        this.establishments = establishments;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.findCompany = findCompany;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const company = await this.findCompany.execute(companyId);
        const duplicate = await this.establishments.findByCode(company.id, input.code.trim());
        if (duplicate) {
            throw new establishment_already_exists_exception_js_1.EstablishmentAlreadyExistsException(input.code.trim());
        }
        const establishment = establishment_entity_js_1.Establishment.create({
            id: this.ids.generate(),
            companyId: company.id,
            code: input.code,
            name: input.name,
            address: input.address,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.establishments.save(establishment, ctx);
            await this.outbox.record(establishment.pullDomainEvents(), ctx);
        });
        const created = await this.establishments.findById(establishment.id);
        if (!created)
            throw new establishment_not_found_exception_js_1.EstablishmentNotFoundException(establishment.id);
        return created;
    }
};
exports.CreateEstablishmentUseCase = CreateEstablishmentUseCase;
exports.CreateEstablishmentUseCase = CreateEstablishmentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(establishment_repository_js_1.ESTABLISHMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, find_company_use_case_js_1.FindCompanyUseCase,
        authentication_1.AuthenticationContext])
], CreateEstablishmentUseCase);
//# sourceMappingURL=create-establishment.use-case.js.map