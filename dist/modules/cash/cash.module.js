"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashModule = void 0;
const common_1 = require("@nestjs/common");
const sales_module_js_1 = require("../sales/sales.module.js");
const close_cash_register_use_case_js_1 = require("./application/use-cases/close-cash-register/close-cash-register.use-case.js");
const get_cash_summary_use_case_js_1 = require("./application/use-cases/get-cash-summary/get-cash-summary.use-case.js");
const list_cash_movements_use_case_js_1 = require("./application/use-cases/list-cash-movements/list-cash-movements.use-case.js");
const open_cash_register_use_case_js_1 = require("./application/use-cases/open-cash-register/open-cash-register.use-case.js");
const register_cash_movement_use_case_js_1 = require("./application/use-cases/register-cash-movement/register-cash-movement.use-case.js");
const cash_repository_impl_js_1 = require("./infrastructure/persistence/repositories/cash.repository.impl.js");
const sale_cash_handler_js_1 = require("./infrastructure/services/sale-cash.handler.js");
const cash_controller_js_1 = require("./presentation/http/controllers/cash.controller.js");
const cash_policy_js_1 = require("./presentation/http/policies/cash.policy.js");
let CashModule = class CashModule {
};
exports.CashModule = CashModule;
exports.CashModule = CashModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => sales_module_js_1.SalesModule)],
        controllers: [cash_controller_js_1.CashController],
        providers: [
            open_cash_register_use_case_js_1.OpenCashRegisterUseCase,
            close_cash_register_use_case_js_1.CloseCashRegisterUseCase,
            register_cash_movement_use_case_js_1.RegisterCashMovementUseCase,
            list_cash_movements_use_case_js_1.ListCashMovementsUseCase,
            get_cash_summary_use_case_js_1.GetCashSummaryUseCase,
            cash_repository_impl_js_1.CashRegisterRepositoryImpl,
            cash_repository_impl_js_1.CashMovementRepositoryImpl,
            cash_repository_impl_js_1.CashRegisterRepositoryProvider,
            cash_repository_impl_js_1.CashMovementRepositoryProvider,
            sale_cash_handler_js_1.SaleCashHandler,
            cash_policy_js_1.CashPolicy,
        ],
        exports: [
            register_cash_movement_use_case_js_1.RegisterCashMovementUseCase,
            list_cash_movements_use_case_js_1.ListCashMovementsUseCase,
            get_cash_summary_use_case_js_1.GetCashSummaryUseCase,
            cash_repository_impl_js_1.CashRegisterRepositoryProvider,
        ],
    })
], CashModule);
//# sourceMappingURL=cash.module.js.map