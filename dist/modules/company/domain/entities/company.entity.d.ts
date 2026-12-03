import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { CompanyVatNumber } from '../value-objects/company-vat-number.vo.js';
export declare enum VatRegime {
    GENERAL = "general",
    SIMPLIFIED = "simplified",
    EXCLUSION = "exclusion"
}
export interface CompanyProps {
    name: string;
    vatNumber: CompanyVatNumber;
    vatRegime: VatRegime;
    address: string;
    phone: string | null;
    email: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export declare class Company extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        name: string;
        vatNumber: string;
        vatRegime: string;
        address: string;
        phone?: string | null;
        email?: string | null;
    }): Company;
    static rehydrate(props: CompanyProps, id: string): Company;
    update(input: {
        name: string;
        vatNumber: string;
        vatRegime: string;
        address: string;
        phone?: string | null;
        email?: string | null;
    }): void;
    private raiseConfigured;
    get id(): string;
    get state(): Readonly<CompanyProps>;
}
