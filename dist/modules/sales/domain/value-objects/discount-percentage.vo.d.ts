import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class DiscountPercentage extends ValueObject<{
    value: number;
}> {
    private constructor();
    static of(raw: number): DiscountPercentage;
    get value(): number;
}
