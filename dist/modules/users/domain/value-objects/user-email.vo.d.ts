import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class UserEmail extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): UserEmail;
    get value(): string;
}
