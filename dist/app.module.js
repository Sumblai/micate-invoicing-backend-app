"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const authorization_1 = require("@nestjs/authorization");
const core_module_1 = require("./core/core.module");
const audit_module_1 = require("./modules/audit/audit.module");
const auth_module_1 = require("./modules/auth/auth.module");
const billing_module_1 = require("./modules/billing/billing.module");
const cash_module_1 = require("./modules/cash/cash.module");
const catalog_module_1 = require("./modules/catalog/catalog.module");
const company_module_1 = require("./modules/company/company.module");
const establishments_module_1 = require("./modules/establishments/establishments.module");
const profiles_module_1 = require("./modules/profiles/profiles.module");
const reporting_module_1 = require("./modules/reporting/reporting.module");
const sales_module_1 = require("./modules/sales/sales.module");
const stock_module_1 = require("./modules/stock/stock.module");
const users_module_1 = require("./modules/users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            authentication_1.AuthenticationModule.forRoot({
                accessToken: { key: process.env['JWT_SECRET'] ?? '', ttl: '8h' },
                refreshToken: false,
            }),
            authorization_1.AuthorizationModule.forRoot(),
            core_module_1.CoreModule,
            users_module_1.UsersModule,
            profiles_module_1.ProfilesModule,
            auth_module_1.AuthModule,
            audit_module_1.AuditModule,
            company_module_1.CompanyModule,
            establishments_module_1.EstablishmentsModule,
            catalog_module_1.CatalogModule,
            stock_module_1.StockModule,
            sales_module_1.SalesModule,
            billing_module_1.BillingModule,
            cash_module_1.CashModule,
            reporting_module_1.ReportingModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map