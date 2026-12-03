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
exports.EstablishmentsController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const index_js_1 = require("../../../../company/index.js");
const establishment_response_mapper_js_1 = require("../../../application/mappers/establishment-response.mapper.js");
const activate_establishment_use_case_js_1 = require("../../../application/use-cases/activate-establishment/activate-establishment.use-case.js");
const create_establishment_use_case_js_1 = require("../../../application/use-cases/create-establishment/create-establishment.use-case.js");
const deactivate_establishment_use_case_js_1 = require("../../../application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js");
const list_establishments_use_case_js_1 = require("../../../application/use-cases/list-establishments/list-establishments.use-case.js");
const update_establishment_use_case_js_1 = require("../../../application/use-cases/update-establishment/update-establishment.use-case.js");
const establishment_request_js_1 = require("../dtos/requests/establishment.request.js");
let EstablishmentsController = class EstablishmentsController {
    createEstablishment;
    listEstablishments;
    updateEstablishment;
    activateEstablishment;
    deactivateEstablishment;
    constructor(createEstablishment, listEstablishments, updateEstablishment, activateEstablishment, deactivateEstablishment) {
        this.createEstablishment = createEstablishment;
        this.listEstablishments = listEstablishments;
        this.updateEstablishment = updateEstablishment;
        this.activateEstablishment = activateEstablishment;
        this.deactivateEstablishment = deactivateEstablishment;
    }
    async list() {
        const establishments = await this.listEstablishments.execute();
        return establishment_response_mapper_js_1.EstablishmentResponseMapper.toResponseList(establishments);
    }
    async create(body) {
        const establishment = await this.createEstablishment.execute(body);
        return establishment_response_mapper_js_1.EstablishmentResponseMapper.toResponse(establishment);
    }
    async update(id, body) {
        const establishment = await this.updateEstablishment.execute({
            id,
            changes: body,
        });
        return establishment_response_mapper_js_1.EstablishmentResponseMapper.toResponse(establishment);
    }
    async activate(id) {
        const establishment = await this.activateEstablishment.execute(id);
        return establishment_response_mapper_js_1.EstablishmentResponseMapper.toResponse(establishment);
    }
    async deactivate(id) {
        const establishment = await this.deactivateEstablishment.execute(id);
        return establishment_response_mapper_js_1.EstablishmentResponseMapper.toResponse(establishment);
    }
};
exports.EstablishmentsController = EstablishmentsController;
__decorate([
    (0, common_1.Get)(),
    authorization_1.Can.Anyone(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EstablishmentsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(index_js_1.CompanyPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [establishment_request_js_1.CreateEstablishmentDto]),
    __metadata("design:returntype", Promise)
], EstablishmentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, authorization_1.Can)(index_js_1.CompanyPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, establishment_request_js_1.UpdateEstablishmentDto]),
    __metadata("design:returntype", Promise)
], EstablishmentsController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/activate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(index_js_1.CompanyPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EstablishmentsController.prototype, "activate", null);
__decorate([
    (0, common_1.Post)(':id/deactivate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(index_js_1.CompanyPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EstablishmentsController.prototype, "deactivate", null);
exports.EstablishmentsController = EstablishmentsController = __decorate([
    (0, common_1.Controller)('establishments'),
    __metadata("design:paramtypes", [create_establishment_use_case_js_1.CreateEstablishmentUseCase,
        list_establishments_use_case_js_1.ListEstablishmentsUseCase,
        update_establishment_use_case_js_1.UpdateEstablishmentUseCase,
        activate_establishment_use_case_js_1.ActivateEstablishmentUseCase,
        deactivate_establishment_use_case_js_1.DeactivateEstablishmentUseCase])
], EstablishmentsController);
//# sourceMappingURL=establishments.controller.js.map