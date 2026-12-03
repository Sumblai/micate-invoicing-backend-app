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
exports.CreateCategoryUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const category_entity_js_1 = require("../../../domain/entities/category.entity.js");
const category_already_exists_exception_js_1 = require("../../../domain/exceptions/category-already-exists.exception.js");
const category_repository_js_1 = require("../../../domain/repositories/category.repository.js");
let CreateCategoryUseCase = class CreateCategoryUseCase {
    categories;
    unitOfWork;
    ids;
    context;
    constructor(categories, unitOfWork, ids, context) {
        this.categories = categories;
        this.unitOfWork = unitOfWork;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const name = input.name.trim();
        const existing = await this.categories.findByName(name, companyId);
        if (existing) {
            throw new category_already_exists_exception_js_1.CategoryAlreadyExistsException(name);
        }
        const category = category_entity_js_1.Category.create({
            id: this.ids.generate(),
            companyId,
            name,
            description: input.description ?? null,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.categories.save(category, ctx);
        });
        return category;
    }
};
exports.CreateCategoryUseCase = CreateCategoryUseCase;
exports.CreateCategoryUseCase = CreateCategoryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(category_repository_js_1.CATEGORY_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, authentication_1.AuthenticationContext])
], CreateCategoryUseCase);
//# sourceMappingURL=create-category.use-case.js.map