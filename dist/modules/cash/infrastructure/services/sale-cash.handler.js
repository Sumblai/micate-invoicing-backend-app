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
var SaleCashHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleCashHandler = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const sale_repository_js_1 = require("../../../sales/domain/repositories/sale.repository.js");
const cash_movement_kind_enum_js_1 = require("../../domain/enums/cash-movement-kind.enum.js");
const register_cash_movement_use_case_js_1 = require("../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js");
let SaleCashHandler = SaleCashHandler_1 = class SaleCashHandler {
    registerCashMovement;
    sales;
    logger = new common_1.Logger(SaleCashHandler_1.name);
    constructor(registerCashMovement, sales) {
        this.registerCashMovement = registerCashMovement;
        this.sales = sales;
    }
    async onSaleRegistered(event) {
        const payload = event.payload;
        const description = await this.describeSale(event.aggregateId, payload.companyId);
        void this.registerCashMovement
            .execute({
            companyId: payload.companyId,
            kind: cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN,
            amount: payload.total,
            description,
            userId: payload.operatorId,
            referenceId: event.aggregateId,
        })
            .catch((error) => {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.error(`Falha ao registar entrada de caixa da venda ${event.aggregateId}: ${message}`);
        });
    }
    async describeSale(saleId, companyId) {
        try {
            const sale = await this.sales.findById(saleId, companyId);
            if (sale)
                return `Venda #${sale.state.number}`;
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Não foi possível resolver o número da venda ${saleId}: ${message}`);
        }
        return `Venda ${saleId}`;
    }
};
exports.SaleCashHandler = SaleCashHandler;
__decorate([
    (0, event_emitter_1.OnEvent)('SaleRegistered'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleCashHandler.prototype, "onSaleRegistered", null);
exports.SaleCashHandler = SaleCashHandler = SaleCashHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(sale_repository_js_1.SALE_REPOSITORY)),
    __metadata("design:paramtypes", [register_cash_movement_use_case_js_1.RegisterCashMovementUseCase, Object])
], SaleCashHandler);
//# sourceMappingURL=sale-cash.handler.js.map