"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryPersistenceMapper = void 0;
const category_entity_js_1 = require("../../../domain/entities/category.entity.js");
class CategoryPersistenceMapper {
    static toDomain(row) {
        return category_entity_js_1.Category.rehydrate({
            companyId: row.companyId,
            name: row.name,
            description: row.description,
            createdAt: row.createdAt,
        }, row.id);
    }
    static toPersistence(category) {
        const state = category.state;
        return {
            companyId: state.companyId,
            name: state.name,
            description: state.description,
        };
    }
}
exports.CategoryPersistenceMapper = CategoryPersistenceMapper;
//# sourceMappingURL=category.persistence.mapper.js.map