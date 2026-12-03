import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class ProfileName extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): ProfileName;
    get value(): string;
}
