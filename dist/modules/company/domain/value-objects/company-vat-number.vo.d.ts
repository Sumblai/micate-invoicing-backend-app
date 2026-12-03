import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class CompanyVatNumber extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): CompanyVatNumber;
    get value(): string;
}
