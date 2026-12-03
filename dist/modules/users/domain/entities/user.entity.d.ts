import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { UserStatus } from '../enums/user-status.enum.js';
import { type PasswordChangeOrigin } from '../events/user.events.js';
import { UserEmail } from '../value-objects/user-email.vo.js';
export interface UserProps {
    companyId: string;
    name: string;
    email: UserEmail;
    passwordHash: string;
    profileId: string;
    status: UserStatus;
    createdAt: Date;
    updatedAt: Date;
}
export declare class User extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        name: string;
        email: string;
        passwordHash: string;
        profileId: string;
    }): User;
    static rehydrate(props: UserProps, id: string): User;
    changePassword(passwordHash: string, origin: PasswordChangeOrigin): void;
    changeProfile(profileId: string): void;
    changeName(name: string): void;
    activate(): void;
    deactivate(): void;
    private touch;
    get id(): string;
    get state(): Readonly<UserProps>;
}
