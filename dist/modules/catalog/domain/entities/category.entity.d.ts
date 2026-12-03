import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
export interface CategoryProps {
    companyId: string;
    name: string;
    description: string | null;
    createdAt: Date;
}
export declare class Category extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        name: string;
        description?: string | null;
    }): Category;
    static rehydrate(props: CategoryProps, id: string): Category;
    rename(name: string): void;
    changeDescription(description: string | null): void;
    get id(): string;
    get state(): Readonly<CategoryProps>;
}
