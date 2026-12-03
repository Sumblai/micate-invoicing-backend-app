import { ProfileName } from '../value-objects/profile-name.vo.js';
export interface ProfileProps {
    name: ProfileName;
    description: string | null;
    permissions: string[];
}
export declare class Profile {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        name: string;
        description?: string | null;
        permissions: string[];
    }): Profile;
    static rehydrate(props: ProfileProps, id: string): Profile;
    rename(name: string): void;
    changeDescription(description: string | null): void;
    updatePermissions(permissions: string[]): void;
    get id(): string;
    get name(): string;
    get description(): string | null;
    get permissions(): readonly string[];
    get state(): Readonly<ProfileProps>;
}
