import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class EstablishmentCode extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): EstablishmentCode;
    get value(): string;
}
