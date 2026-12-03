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
exports.CloseCashRegisterUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const cash_movement_kind_enum_js_1 = require("../../../domain/enums/cash-movement-kind.enum.js");
const cash_exceptions_js_1 = require("../../../domain/exceptions/cash.exceptions.js");
const cash_repository_js_1 = require("../../../domain/repositories/cash.repository.js");
let CloseCashRegisterUseCase = class CloseCashRegisterUseCase {
    registers;
    movements;
    unitOfWork;
    outbox;
    context;
    constructor(registers, movements, unitOfWork, outbox, context) {
        this.registers = registers;
        this.movements = movements;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.context = context;
    }
    async execute(input) {
        const companyId = input.companyId ?? this.context.requireUser().companyId;
        const register = await this.registers.findOpen(companyId);
        if (!register)
            throw new cash_exceptions_js_1.CashRegisterNotFoundException();
        const sums = await this.movements.sumByKind(companyId, register.state.openedAt, new Date());
        const total = (kind) => sums.find((s) => s.kind === kind)?.total ?? 0;
        const expectedAmount = register.state.openingAmount.value +
            total(cash_movement_kind_enum_js_1.CashMovementKind.REVENUE) +
            total(cash_movement_kind_enum_js_1.CashMovementKind.CASH_IN) +
            total(cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN) -
            total(cash_movement_kind_enum_js_1.CashMovementKind.EXPENSE) -
            total(cash_movement_kind_enum_js_1.CashMovementKind.CASH_OUT);
        if (input.closingAmount < 0) {
            throw new cash_exceptions_js_1.InvalidCashMovementException('A contagem de fecho é inválida');
        }
        register.close({
            closedBy: input.closedBy,
            closingAmount: input.closingAmount,
            expectedAmount,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.registers.save(register, ctx);
            await this.outbox.record(register.pullDomainEvents(), ctx);
        });
        return register;
    }
};
exports.CloseCashRegisterUseCase = CloseCashRegisterUseCase;
exports.CloseCashRegisterUseCase = CloseCashRegisterUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cash_repository_js_1.CASH_REGISTER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(cash_repository_js_1.CASH_MOVEMENT_REPOSITORY)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, authentication_1.AuthenticationContext])
], CloseCashRegisterUseCase);
//# sourceMappingURL=close-cash-register.use-case.js.map