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
exports.CategoriesController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const category_response_mapper_js_1 = require("../../../application/mappers/category-response.mapper.js");
const create_category_use_case_js_1 = require("../../../application/use-cases/create-category/create-category.use-case.js");
const list_categories_use_case_js_1 = require("../../../application/use-cases/list-categories/list-categories.use-case.js");
const create_category_request_js_1 = require("../dtos/requests/create-category.request.js");
const catalog_policy_js_1 = require("../policies/catalog.policy.js");
let CategoriesController = class CategoriesController {
    createCategory;
    listCategories;
    constructor(createCategory, listCategories) {
        this.createCategory = createCategory;
        this.listCategories = listCategories;
    }
    async list() {
        const categories = await this.listCategories.execute();
        return category_response_mapper_js_1.CategoryResponseMapper.toResponseList(categories);
    }
    async create(body) {
        const category = await this.createCategory.execute(body);
        return category_response_mapper_js_1.CategoryResponseMapper.toResponse(category);
    }
};
exports.CategoriesController = CategoriesController;
__decorate([
    (0, common_1.Get)(),
    authorization_1.Can.Anyone(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CategoriesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(catalog_policy_js_1.CatalogPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_category_request_js_1.CreateCategoryDto]),
    __metadata("design:returntype", Promise)
], CategoriesController.prototype, "create", null);
exports.CategoriesController = CategoriesController = __decorate([
    (0, common_1.Controller)('categories'),
    __metadata("design:paramtypes", [create_category_use_case_js_1.CreateCategoryUseCase,
        list_categories_use_case_js_1.ListCategoriesUseCase])
], CategoriesController);
//# sourceMappingURL=categories.controller.js.map