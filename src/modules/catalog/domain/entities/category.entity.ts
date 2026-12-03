import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';

export interface CategoryProps {
  companyId: string;
  name: string;
  description: string | null;
  createdAt: Date;
}

/** Entidade Category — categoria de produtos do catálogo. */
export class Category extends AggregateRoot {
  private constructor(
    private props: CategoryProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    name: string;
    description?: string | null;
  }): Category {
    return new Category(
      {
        companyId: input.companyId,
        name: input.name.trim(),
        description: input.description ?? null,
        createdAt: new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: CategoryProps, id: string): Category {
    return new Category(props, id);
  }

  rename(name: string): void {
    this.props.name = name.trim();
  }

  changeDescription(description: string | null): void {
    this.props.description = description;
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<CategoryProps> {
    return this.props;
  }
}
