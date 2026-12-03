import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import {
  EstablishmentCreated,
  EstablishmentUpdated,
} from '../events/establishment.events.js';
import { EstablishmentCode } from '../value-objects/establishment-code.vo.js';

export interface EstablishmentProps {
  companyId: string;
  code: EstablishmentCode;
  name: string;
  address: string;
  active: boolean;
  createdAt: Date;
}

/**
 * Entidade Establishment (agregado) — estabelecimento registado na AGT
 * (art. 24.º do DP 71/25).
 */
export class Establishment extends AggregateRoot {
  private constructor(
    private props: EstablishmentProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    code: string;
    name: string;
    address: string;
  }): Establishment {
    const establishment = new Establishment(
      {
        companyId: input.companyId,
        code: EstablishmentCode.create(input.code),
        name: input.name.trim(),
        address: input.address.trim(),
        active: true,
        createdAt: new Date(),
      },
      input.id,
    );
    establishment.raise(
      new EstablishmentCreated(input.id, {
        code: input.code.trim(),
        name: input.name.trim(),
      }),
    );
    return establishment;
  }

  static rehydrate(props: EstablishmentProps, id: string): Establishment {
    return new Establishment(props, id);
  }

  update(input: { name?: string; address?: string }): void {
    const changes: Record<string, unknown> = {};
    if (input.name !== undefined) {
      this.props.name = input.name.trim();
      changes['name'] = this.props.name;
    }
    if (input.address !== undefined) {
      this.props.address = input.address.trim();
      changes['address'] = this.props.address;
    }
    if (Object.keys(changes).length === 0) return;
    this.raise(new EstablishmentUpdated(this._id, { changes }));
  }

  activate(): void {
    if (this.props.active) return;
    this.props.active = true;
    this.raise(
      new EstablishmentUpdated(this._id, { changes: { active: true } }),
    );
  }

  deactivate(): void {
    if (!this.props.active) return;
    this.props.active = false;
    this.raise(
      new EstablishmentUpdated(this._id, { changes: { active: false } }),
    );
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<EstablishmentProps> {
    return this.props;
  }
}
