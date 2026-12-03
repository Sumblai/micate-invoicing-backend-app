import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class ProductPrice extends ValueObject<{
    value: number;
}> {
    private constructor();
    static create(raw: number): ProductPrice;
    get value(): number;
}
