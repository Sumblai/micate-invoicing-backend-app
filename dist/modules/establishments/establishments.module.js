"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentsModule = void 0;
const common_1 = require("@nestjs/common");
const company_module_js_1 = require("../company/company.module.js");
const activate_establishment_use_case_js_1 = require("./application/use-cases/activate-establishment/activate-establishment.use-case.js");
const create_establishment_use_case_js_1 = require("./application/use-cases/create-establishment/create-establishment.use-case.js");
const deactivate_establishment_use_case_js_1 = require("./application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js");
const list_establishments_use_case_js_1 = require("./application/use-cases/list-establishments/list-establishments.use-case.js");
const update_establishment_use_case_js_1 = require("./application/use-cases/update-establishment/update-establishment.use-case.js");
const establishment_repository_js_1 = require("./domain/repositories/establishment.repository.js");
const establishment_repository_impl_js_1 = require("./infrastructure/persistence/repositories/establishment.repository.impl.js");
const establishments_controller_js_1 = require("./presentation/http/controllers/establishments.controller.js");
let EstablishmentsModule = class EstablishmentsModule {
};
exports.EstablishmentsModule = EstablishmentsModule;
exports.EstablishmentsModule = EstablishmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [company_module_js_1.CompanyModule],
        controllers: [establishments_controller_js_1.EstablishmentsController],
        providers: [
            create_establishment_use_case_js_1.CreateEstablishmentUseCase,
            update_establishment_use_case_js_1.UpdateEstablishmentUseCase,
            list_establishments_use_case_js_1.ListEstablishmentsUseCase,
            activate_establishment_use_case_js_1.ActivateEstablishmentUseCase,
            deactivate_establishment_use_case_js_1.DeactivateEstablishmentUseCase,
            establishment_repository_impl_js_1.EstablishmentRepositoryImpl,
            {
                provide: establishment_repository_js_1.ESTABLISHMENT_REPOSITORY,
                useExisting: establishment_repository_impl_js_1.EstablishmentRepositoryImpl,
            },
        ],
        exports: [establishment_repository_js_1.ESTABLISHMENT_REPOSITORY, list_establishments_use_case_js_1.ListEstablishmentsUseCase],
    })
], EstablishmentsModule);
//# sourceMappingURL=establishments.module.js.map