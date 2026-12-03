"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyResponseMapper = void 0;
class CompanyResponseMapper {
    static toResponse(company) {
        const state = company.state;
        return {
            id: company.id,
            name: state.name,
            vatNumber: state.vatNumber.value,
            vatRegime: state.vatRegime,
            address: state.address,
            phone: state.phone,
            email: state.email,
            createdAt: state.createdAt,
            updatedAt: state.updatedAt,
        };
    }
}
exports.CompanyResponseMapper = CompanyResponseMapper;
//# sourceMappingURL=company-response.mapper.js.map