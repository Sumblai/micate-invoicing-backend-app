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
exports.SalesController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const sale_response_mapper_js_1 = require("../../../application/mappers/sale-response.mapper.js");
const cancel_sale_use_case_js_1 = require("../../../application/use-cases/cancel-sale/cancel-sale.use-case.js");
const find_sale_by_id_use_case_js_1 = require("../../../application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js");
const list_sales_use_case_js_1 = require("../../../application/use-cases/list-sales/list-sales.use-case.js");
const register_sale_use_case_js_1 = require("../../../application/use-cases/register-sale/register-sale.use-case.js");
const list_sales_request_js_1 = require("../dtos/requests/list-sales.request.js");
const register_sale_request_js_1 = require("../dtos/requests/register-sale.request.js");
const sale_policy_js_1 = require("../policies/sale.policy.js");
let SalesController = class SalesController {
    registerSale;
    findSaleById;
    listSales;
    cancelSale;
    constructor(registerSale, findSaleById, listSales, cancelSale) {
        this.registerSale = registerSale;
        this.findSaleById = findSaleById;
        this.listSales = listSales;
        this.cancelSale = cancelSale;
    }
    async list(query) {
        const sales = await this.listSales.execute({
            operatorId: query.operatorId,
            fromDate: query.fromDate,
            toDate: query.toDate,
        });
        return sale_response_mapper_js_1.SaleResponseMapper.toResponseList(sales);
    }
    async register(body) {
        const sale = await this.registerSale.execute(body);
        return sale_response_mapper_js_1.SaleResponseMapper.toResponse(sale);
    }
    async get(id) {
        const sale = await this.findSaleById.execute({ id });
        return sale_response_mapper_js_1.SaleResponseMapper.toResponse(sale);
    }
    async cancel(id, body) {
        const sale = await this.cancelSale.execute({ id, reason: body.reason });
        return sale_response_mapper_js_1.SaleResponseMapper.toResponse(sale);
    }
};
exports.SalesController = SalesController;
__decorate([
    (0, common_1.Get)(),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [list_sales_request_js_1.ListSalesQueryDto]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(sale_policy_js_1.SalePolicy, 'register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_sale_request_js_1.RegisterSaleDto]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "register", null);
__decorate([
    (0, common_1.Get)(':id'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "get", null);
__decorate([
    (0, common_1.Post)(':id/cancel'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(sale_policy_js_1.SalePolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, register_sale_request_js_1.CancelSaleDto]),
    __metadata("design:returntype", Promise)
], SalesController.prototype, "cancel", null);
exports.SalesController = SalesController = __decorate([
    (0, common_1.Controller)('sales'),
    __metadata("design:paramtypes", [register_sale_use_case_js_1.RegisterSaleUseCase,
        find_sale_by_id_use_case_js_1.FindSaleByIdUseCase,
        list_sales_use_case_js_1.ListSalesUseCase,
        cancel_sale_use_case_js_1.CancelSaleUseCase])
], SalesController);
//# sourceMappingURL=sales.controller.js.map