"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyPersistenceMapper = void 0;
const company_entity_js_1 = require("../../../domain/entities/company.entity.js");
const company_vat_number_vo_js_1 = require("../../../domain/value-objects/company-vat-number.vo.js");
class CompanyPersistenceMapper {
    static toDomain(row) {
        return company_entity_js_1.Company.rehydrate({
            name: row.name,
            vatNumber: company_vat_number_vo_js_1.CompanyVatNumber.create(row.vatNumber),
            vatRegime: row.vatRegime,
            address: row.address,
            phone: row.phone,
            email: row.email,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        }, row.id);
    }
    static toPersistence(company) {
        const state = company.state;
        return {
            name: state.name,
            vatNumber: state.vatNumber.value,
            vatRegime: state.vatRegime,
            address: state.address,
            phone: state.phone,
            email: state.email,
            updatedAt: state.updatedAt,
        };
    }
}
exports.CompanyPersistenceMapper = CompanyPersistenceMapper;
//# sourceMappingURL=company.persistence.mapper.js.map