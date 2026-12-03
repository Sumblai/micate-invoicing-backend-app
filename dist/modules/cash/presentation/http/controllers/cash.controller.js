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
exports.CashController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const cash_response_mapper_js_1 = require("../../../application/mappers/cash-response.mapper.js");
const close_cash_register_use_case_js_1 = require("../../../application/use-cases/close-cash-register/close-cash-register.use-case.js");
const get_cash_summary_use_case_js_1 = require("../../../application/use-cases/get-cash-summary/get-cash-summary.use-case.js");
const list_cash_movements_use_case_js_1 = require("../../../application/use-cases/list-cash-movements/list-cash-movements.use-case.js");
const open_cash_register_use_case_js_1 = require("../../../application/use-cases/open-cash-register/open-cash-register.use-case.js");
const register_cash_movement_use_case_js_1 = require("../../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js");
const cash_request_js_1 = require("../dtos/requests/cash.request.js");
const cash_policy_js_1 = require("../policies/cash.policy.js");
let CashController = class CashController {
    openCashRegister;
    closeCashRegister;
    registerCashMovement;
    listCashMovements;
    getCashSummary;
    constructor(openCashRegister, closeCashRegister, registerCashMovement, listCashMovements, getCashSummary) {
        this.openCashRegister = openCashRegister;
        this.closeCashRegister = closeCashRegister;
        this.registerCashMovement = registerCashMovement;
        this.listCashMovements = listCashMovements;
        this.getCashSummary = getCashSummary;
    }
    async open(body) {
        const register = await this.openCashRegister.execute(body);
        return cash_response_mapper_js_1.CashResponseMapper.toRegisterResponse(register);
    }
    async close(body) {
        const register = await this.closeCashRegister.execute(body);
        return cash_response_mapper_js_1.CashResponseMapper.toRegisterResponse(register);
    }
    async registerMovement(body) {
        const movement = await this.registerCashMovement.execute(body);
        return cash_response_mapper_js_1.CashResponseMapper.toMovementResponse(movement);
    }
    async listMovements(page, limit, kind) {
        const movements = await this.listCashMovements.execute({
            page: page ? Number(page) : undefined,
            limit: limit ? Number(limit) : undefined,
            kind,
        });
        return cash_response_mapper_js_1.CashResponseMapper.toMovementResponseList(movements);
    }
    summary(fromDate, toDate) {
        return this.getCashSummary.execute({
            fromDate: fromDate ? new Date(fromDate) : undefined,
            toDate: toDate ? new Date(toDate) : undefined,
        });
    }
};
exports.CashController = CashController;
__decorate([
    (0, common_1.Post)('registers/open'),
    (0, authorization_1.Can)(cash_policy_js_1.CashPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cash_request_js_1.OpenCashRegisterDto]),
    __metadata("design:returntype", Promise)
], CashController.prototype, "open", null);
__decorate([
    (0, common_1.Post)('registers/close'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(cash_policy_js_1.CashPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cash_request_js_1.CloseCashRegisterDto]),
    __metadata("design:returntype", Promise)
], CashController.prototype, "close", null);
__decorate([
    (0, common_1.Post)('movements'),
    (0, authorization_1.Can)(cash_policy_js_1.CashPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cash_request_js_1.RegisterCashMovementDto]),
    __metadata("design:returntype", Promise)
], CashController.prototype, "registerMovement", null);
__decorate([
    (0, common_1.Get)('movements'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('kind')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], CashController.prototype, "listMovements", null);
__decorate([
    (0, common_1.Get)('summary'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)('fromDate')),
    __param(1, (0, common_1.Query)('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CashController.prototype, "summary", null);
exports.CashController = CashController = __decorate([
    (0, common_1.Controller)('cash'),
    __metadata("design:paramtypes", [open_cash_register_use_case_js_1.OpenCashRegisterUseCase,
        close_cash_register_use_case_js_1.CloseCashRegisterUseCase,
        register_cash_movement_use_case_js_1.RegisterCashMovementUseCase,
        list_cash_movements_use_case_js_1.ListCashMovementsUseCase,
        get_cash_summary_use_case_js_1.GetCashSummaryUseCase])
], CashController);
//# sourceMappingURL=cash.controller.js.map