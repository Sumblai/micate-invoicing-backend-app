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
exports.GenerateSaftUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const find_company_use_case_js_1 = require("../../../../company/application/use-cases/find-company/find-company.use-case.js");
const list_products_use_case_js_1 = require("../../../../catalog/application/use-cases/list-products/list-products.use-case.js");
const list_stock_items_use_case_js_1 = require("../../../../stock/application/use-cases/list-stock-items/list-stock-items.use-case.js");
const product_type_enum_js_1 = require("../../../../catalog/domain/enums/product-type.enum.js");
const generator_ports_interface_js_1 = require("../../interfaces/generator-ports.interface.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
let GenerateSaftUseCase = class GenerateSaftUseCase {
    saft;
    documents;
    findCompany;
    listStockItems;
    listProducts;
    context;
    constructor(saft, documents, findCompany, listStockItems, listProducts, context) {
        this.saft = saft;
        this.documents = documents;
        this.findCompany = findCompany;
        this.listStockItems = listStockItems;
        this.listProducts = listProducts;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const company = await this.findCompany.execute(companyId);
        const year = input.year ?? new Date().getFullYear() - 1;
        if (input.kind === 'inventory') {
            const [items, products] = await Promise.all([
                this.listStockItems.execute(),
                this.listProducts.execute(),
            ]);
            const productsById = new Map(products.map((p) => [p.id, p]));
            const xml = this.saft.generateInventoryXml({
                taxRegistrationNumber: company.state.vatNumber.value,
                companyName: company.state.name,
                fiscalYear: year,
                costingMethod: 'FIFO',
                items: items.map((item) => {
                    const product = productsById.get(item.productId);
                    return {
                        productType: product?.state.productType ?? product_type_enum_js_1.ProductType.MERCHANDISE,
                        productCode: item.productCode,
                        productDescription: item.productName,
                        quantity: item.quantity,
                        unitOfMeasure: product?.state.unitOfMeasure ?? 'UN',
                        value: round2(item.quantity * (product?.state.purchasePrice.value ?? 0)),
                    };
                }),
            });
            return {
                filename: `saft-inventario-${year}.xml`,
                xml,
            };
        }
        const all = await this.documents.findAll(companyId, {
            fromDate: new Date(`${year}-01-01`),
            toDate: new Date(`${year}-12-31`),
        });
        const xml = this.saft.generateInvoicingXml({
            taxRegistrationNumber: company.state.vatNumber.value,
            companyName: company.state.name,
            fiscalYear: year,
            startDate: `${year}-01-01`,
            endDate: `${year}-12-31`,
            documents: all.map((doc) => ({
                documentNo: doc.state.documentNo.value,
                documentType: doc.state.documentType,
                documentDate: doc.state.documentDate.toISOString().slice(0, 10),
                customerTaxID: doc.state.customerTaxID,
                grossTotal: doc.state.grossTotal,
                taxPayable: doc.state.taxPayable,
                netTotal: doc.state.netTotal,
            })),
        });
        return { filename: `saft-facturacao-${year}.xml`, xml };
    }
};
exports.GenerateSaftUseCase = GenerateSaftUseCase;
exports.GenerateSaftUseCase = GenerateSaftUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(generator_ports_interface_js_1.SAFT_GENERATOR)),
    __param(1, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object, find_company_use_case_js_1.FindCompanyUseCase,
        list_stock_items_use_case_js_1.ListStockItemsUseCase,
        list_products_use_case_js_1.ListProductsUseCase,
        authentication_1.AuthenticationContext])
], GenerateSaftUseCase);
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
//# sourceMappingURL=generate-saft.use-case.js.map