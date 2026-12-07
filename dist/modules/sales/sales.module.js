"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesModule = void 0;
const common_1 = require("@nestjs/common");
const cash_module_js_1 = require("../cash/cash.module.js");
const catalog_module_js_1 = require("../catalog/catalog.module.js");
const stock_module_js_1 = require("../stock/stock.module.js");
const cancel_sale_use_case_js_1 = require("./application/use-cases/cancel-sale/cancel-sale.use-case.js");
const find_sale_by_id_use_case_js_1 = require("./application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js");
const list_sales_use_case_js_1 = require("./application/use-cases/list-sales/list-sales.use-case.js");
const register_sale_use_case_js_1 = require("./application/use-cases/register-sale/register-sale.use-case.js");
const sale_repository_js_1 = require("./domain/repositories/sale.repository.js");
const sale_repository_impl_js_1 = require("./infrastructure/persistence/repositories/sale.repository.impl.js");
const sales_controller_js_1 = require("./presentation/http/controllers/sales.controller.js");
const sale_policy_js_1 = require("./presentation/http/policies/sale.policy.js");
let SalesModule = class SalesModule {
};
exports.SalesModule = SalesModule;
exports.SalesModule = SalesModule = __decorate([
    (0, common_1.Module)({
        imports: [catalog_module_js_1.CatalogModule, (0, common_1.forwardRef)(() => stock_module_js_1.StockModule), (0, common_1.forwardRef)(() => cash_module_js_1.CashModule)],
        controllers: [sales_controller_js_1.SalesController],
        providers: [
            register_sale_use_case_js_1.RegisterSaleUseCase,
            find_sale_by_id_use_case_js_1.FindSaleByIdUseCase,
            list_sales_use_case_js_1.ListSalesUseCase,
            cancel_sale_use_case_js_1.CancelSaleUseCase,
            sale_repository_impl_js_1.SaleRepositoryImpl,
            { provide: sale_repository_js_1.SALE_REPOSITORY, useExisting: sale_repository_impl_js_1.SaleRepositoryImpl },
            sale_policy_js_1.SalePolicy,
        ],
        exports: [sale_repository_js_1.SALE_REPOSITORY, find_sale_by_id_use_case_js_1.FindSaleByIdUseCase, list_sales_use_case_js_1.ListSalesUseCase],
    })
], SalesModule);
//# sourceMappingURL=sales.module.js.map