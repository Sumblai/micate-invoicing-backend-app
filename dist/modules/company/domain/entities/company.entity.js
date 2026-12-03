"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Company = exports.VatRegime = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const company_events_js_1 = require("../events/company.events.js");
const company_vat_number_vo_js_1 = require("../value-objects/company-vat-number.vo.js");
var VatRegime;
(function (VatRegime) {
    VatRegime["GENERAL"] = "general";
    VatRegime["SIMPLIFIED"] = "simplified";
    VatRegime["EXCLUSION"] = "exclusion";
})(VatRegime || (exports.VatRegime = VatRegime = {}));
class Company extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        const now = new Date();
        const company = new Company({
            name: input.name.trim(),
            vatNumber: company_vat_number_vo_js_1.CompanyVatNumber.create(input.vatNumber),
            vatRegime: input.vatRegime,
            address: input.address.trim(),
            phone: input.phone ?? null,
            email: input.email ?? null,
            createdAt: now,
            updatedAt: now,
        }, input.id);
        company.raiseConfigured();
        return company;
    }
    static rehydrate(props, id) {
        return new Company(props, id);
    }
    update(input) {
        this.props = {
            ...this.props,
            name: input.name.trim(),
            vatNumber: company_vat_number_vo_js_1.CompanyVatNumber.create(input.vatNumber),
            vatRegime: input.vatRegime,
            address: input.address.trim(),
            phone: input.phone ?? null,
            email: input.email ?? null,
            updatedAt: new Date(),
        };
        this.raiseConfigured();
    }
    raiseConfigured() {
        this.raise(new company_events_js_1.CompanyConfigured(this._id, {
            name: this.props.name,
            vatNumber: this.props.vatNumber.value,
            vatRegime: this.props.vatRegime,
        }));
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.Company = Company;
//# sourceMappingURL=company.entity.js.map