import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare const PASSWORD_MIN_LENGTH = 8;
export declare const PASSWORD_MAX_LENGTH = 256;
export declare class UserPassword extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): UserPassword;
    get value(): string;
}
