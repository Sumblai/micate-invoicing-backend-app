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
exports.UpdateEstablishmentUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const establishment_not_found_exception_js_1 = require("../../../domain/exceptions/establishment-not-found.exception.js");
const establishment_repository_js_1 = require("../../../domain/repositories/establishment.repository.js");
let UpdateEstablishmentUseCase = class UpdateEstablishmentUseCase {
    establishments;
    unitOfWork;
    outbox;
    context;
    constructor(establishments, unitOfWork, outbox, context) {
        this.establishments = establishments;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.context = context;
    }
    async execute(command) {
        const companyId = this.context.requireUser().companyId;
        const establishment = await this.establishments.findById(command.id);
        if (!establishment || establishment.state.companyId !== companyId) {
            throw new establishment_not_found_exception_js_1.EstablishmentNotFoundException(command.id);
        }
        establishment.update(command.changes);
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.establishments.save(establishment, ctx);
            await this.outbox.record(establishment.pullDomainEvents(), ctx);
        });
        const updated = await this.establishments.findById(command.id);
        if (!updated)
            throw new establishment_not_found_exception_js_1.EstablishmentNotFoundException(command.id);
        return updated;
    }
};
exports.UpdateEstablishmentUseCase = UpdateEstablishmentUseCase;
exports.UpdateEstablishmentUseCase = UpdateEstablishmentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(establishment_repository_js_1.ESTABLISHMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, authentication_1.AuthenticationContext])
], UpdateEstablishmentUseCase);
//# sourceMappingURL=update-establishment.use-case.js.map