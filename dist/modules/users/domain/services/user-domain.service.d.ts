import { UserEmail } from '../value-objects/user-email.vo.js';
import { UserPassword } from '../value-objects/user-password.vo.js';
export interface ValidatedCredentials {
    readonly email: UserEmail;
    readonly password: UserPassword;
}
export declare class UserDomainService {
    validateCredentials(input: {
        email: string;
        password: string;
    }): ValidatedCredentials;
}
