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
exports.GetCashSummaryUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const list_sales_use_case_js_1 = require("../../../../sales/application/use-cases/list-sales/list-sales.use-case.js");
const payment_method_enum_js_1 = require("../../../../sales/domain/enums/payment-method.enum.js");
const cash_movement_kind_enum_js_1 = require("../../../domain/enums/cash-movement-kind.enum.js");
const cash_repository_js_1 = require("../../../domain/repositories/cash.repository.js");
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
let GetCashSummaryUseCase = class GetCashSummaryUseCase {
    registers;
    movements;
    listSales;
    context;
    constructor(registers, movements, listSales, context) {
        this.registers = registers;
        this.movements = movements;
        this.listSales = listSales;
        this.context = context;
    }
    async execute(input) {
        const companyId = input.companyId ?? this.context.requireUser().companyId;
        const [sums, sales, open] = await Promise.all([
            this.movements.sumByKind(companyId, input.fromDate, input.toDate),
            this.listSales.execute({ fromDate: input.fromDate, toDate: input.toDate }),
            this.registers.findOpen(companyId),
        ]);
        const total = (kind) => sums.find((s) => s.kind === kind)?.total ?? 0;
        const completedSales = sales.filter((sale) => sale.state.status === payment_method_enum_js_1.SaleStatus.COMPLETED);
        const totalSales = round2(completedSales.reduce((sum, sale) => sum + sale.state.total.value, 0));
        const totalExpenses = total(cash_movement_kind_enum_js_1.CashMovementKind.EXPENSE);
        return {
            registerOpen: open !== null,
            totalRevenue: round2(total(cash_movement_kind_enum_js_1.CashMovementKind.REVENUE) + total(cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN)),
            totalSales,
            totalExpenses,
            totalCashOut: total(cash_movement_kind_enum_js_1.CashMovementKind.CASH_OUT),
            cashBalance: round2(total(cash_movement_kind_enum_js_1.CashMovementKind.REVENUE) +
                total(cash_movement_kind_enum_js_1.CashMovementKind.CASH_IN) +
                total(cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN) -
                totalExpenses -
                total(cash_movement_kind_enum_js_1.CashMovementKind.CASH_OUT)),
            estimatedGrossProfit: round2(totalSales - totalExpenses),
            saleCount: completedSales.length,
        };
    }
};
exports.GetCashSummaryUseCase = GetCashSummaryUseCase;
exports.GetCashSummaryUseCase = GetCashSummaryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cash_repository_js_1.CASH_REGISTER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(cash_repository_js_1.CASH_MOVEMENT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object, list_sales_use_case_js_1.ListSalesUseCase,
        authentication_1.AuthenticationContext])
], GetCashSummaryUseCase);
//# sourceMappingURL=get-cash-summary.use-case.js.map