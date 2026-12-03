"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryResponseMapper = void 0;
class CategoryResponseMapper {
    static toResponse(category) {
        const state = category.state;
        return {
            id: category.id,
            name: state.name,
            description: state.description,
            createdAt: state.createdAt,
        };
    }
    static toResponseList(categories) {
        return categories.map((category) => this.toResponse(category));
    }
}
exports.CategoryResponseMapper = CategoryResponseMapper;
//# sourceMappingURL=category-response.mapper.js.map