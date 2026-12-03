import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
export declare class UserCreated extends BaseDomainEvent<{
    companyId: string;
    name: string;
    email: string;
    profileId: string;
}> {
    readonly aggregateId: string;
    readonly payload: {
        companyId: string;
        name: string;
        email: string;
        profileId: string;
    };
    readonly eventName = "UserCreated";
    readonly aggregateType = "User";
    constructor(aggregateId: string, payload: {
        companyId: string;
        name: string;
        email: string;
        profileId: string;
    });
}
export type PasswordChangeOrigin = 'self' | 'admin' | 'reset';
export declare class PasswordChanged extends BaseDomainEvent<{
    origin: PasswordChangeOrigin;
}> {
    readonly aggregateId: string;
    readonly payload: {
        origin: PasswordChangeOrigin;
    };
    readonly eventName = "PasswordChanged";
    readonly aggregateType = "User";
    constructor(aggregateId: string, payload: {
        origin: PasswordChangeOrigin;
    });
}
export declare class UserUpdated extends BaseDomainEvent<{
    changes: Record<string, unknown>;
}> {
    readonly aggregateId: string;
    readonly payload: {
        changes: Record<string, unknown>;
    };
    readonly eventName = "UserUpdated";
    readonly aggregateType = "User";
    constructor(aggregateId: string, payload: {
        changes: Record<string, unknown>;
    });
}
