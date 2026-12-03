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
exports.OpenCashRegisterUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const cash_register_entity_js_1 = require("../../../domain/entities/cash-register.entity.js");
const cash_exceptions_js_1 = require("../../../domain/exceptions/cash.exceptions.js");
const cash_repository_js_1 = require("../../../domain/repositories/cash.repository.js");
let OpenCashRegisterUseCase = class OpenCashRegisterUseCase {
    registers;
    unitOfWork;
    outbox;
    ids;
    context;
    constructor(registers, unitOfWork, outbox, ids, context) {
        this.registers = registers;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = input.companyId ?? this.context.requireUser().companyId;
        const open = await this.registers.findOpen(companyId);
        if (open)
            throw new cash_exceptions_js_1.CashRegisterAlreadyOpenException();
        const register = cash_register_entity_js_1.CashRegister.open({
            id: this.ids.generate(),
            companyId,
            openedBy: input.openedBy,
            openingAmount: input.openingAmount,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.registers.save(register, ctx);
            await this.outbox.record(register.pullDomainEvents(), ctx);
        });
        return register;
    }
};
exports.OpenCashRegisterUseCase = OpenCashRegisterUseCase;
exports.OpenCashRegisterUseCase = OpenCashRegisterUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cash_repository_js_1.CASH_REGISTER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, authentication_1.AuthenticationContext])
], OpenCashRegisterUseCase);
//# sourceMappingURL=open-cash-register.use-case.js.map