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
exports.RegisterCashMovementUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const cash_movement_kind_enum_js_1 = require("../../../domain/enums/cash-movement-kind.enum.js");
const cash_exceptions_js_1 = require("../../../domain/exceptions/cash.exceptions.js");
const cash_repository_js_1 = require("../../../domain/repositories/cash.repository.js");
let RegisterCashMovementUseCase = class RegisterCashMovementUseCase {
    registers;
    movements;
    unitOfWork;
    ids;
    context;
    constructor(registers, movements, unitOfWork, ids, context) {
        this.registers = registers;
        this.movements = movements;
        this.unitOfWork = unitOfWork;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = input.companyId ?? this.context.requireUser().companyId;
        const kind = input.kind;
        if (input.amount <= 0) {
            throw new cash_exceptions_js_1.InvalidCashMovementException('O valor tem de ser positivo');
        }
        if (!input.description.trim()) {
            throw new cash_exceptions_js_1.InvalidCashMovementException('A descrição é obrigatória');
        }
        const open = await this.registers.findOpen(companyId);
        if (!open && kind !== cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN) {
            throw new cash_exceptions_js_1.InvalidCashMovementException('Abra o caixa antes de registar movimentos');
        }
        const movement = cash_repository_js_1.CashMovement.create({
            id: this.ids.generate(),
            companyId,
            registerId: open?.id ?? null,
            kind,
            amount: input.amount,
            description: input.description,
            referenceId: input.referenceId ?? null,
            userId: input.userId ?? null,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.movements.save(movement, ctx);
        });
        return movement;
    }
};
exports.RegisterCashMovementUseCase = RegisterCashMovementUseCase;
exports.RegisterCashMovementUseCase = RegisterCashMovementUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cash_repository_js_1.CASH_REGISTER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(cash_repository_js_1.CASH_MOVEMENT_REPOSITORY)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, authentication_1.AuthenticationContext])
], RegisterCashMovementUseCase);
//# sourceMappingURL=register-cash-movement.use-case.js.map