import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class ProductCode extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): ProductCode;
    get value(): string;
}
