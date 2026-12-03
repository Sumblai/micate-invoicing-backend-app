import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { CompanyConfigured } from '../events/company.events.js';
import { CompanyVatNumber } from '../value-objects/company-vat-number.vo.js';

/** Regimes de IVA aplicáveis em Angola. */
export enum VatRegime {
  GENERAL = 'general',
  SIMPLIFIED = 'simplified',
  EXCLUSION = 'exclusion',
}

export interface CompanyProps {
  name: string;
  vatNumber: CompanyVatNumber;
  vatRegime: VatRegime;
  address: string;
  phone: string | null;
  email: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Entidade Company (agregado) — dados fiscais da empresa
 * (art. 10.º do DP 71/25). Registo único por instalação do Micate Factura.
 */
export class Company extends AggregateRoot {
  private constructor(
    private props: CompanyProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    name: string;
    vatNumber: string;
    vatRegime: string;
    address: string;
    phone?: string | null;
    email?: string | null;
  }): Company {
    const now = new Date();
    const company = new Company(
      {
        name: input.name.trim(),
        vatNumber: CompanyVatNumber.create(input.vatNumber),
        vatRegime: input.vatRegime as VatRegime,
        address: input.address.trim(),
        phone: input.phone ?? null,
        email: input.email ?? null,
        createdAt: now,
        updatedAt: now,
      },
      input.id,
    );
    company.raiseConfigured();
    return company;
  }

  static rehydrate(props: CompanyProps, id: string): Company {
    return new Company(props, id);
  }

  update(input: {
    name: string;
    vatNumber: string;
    vatRegime: string;
    address: string;
    phone?: string | null;
    email?: string | null;
  }): void {
    this.props = {
      ...this.props,
      name: input.name.trim(),
      vatNumber: CompanyVatNumber.create(input.vatNumber),
      vatRegime: input.vatRegime as VatRegime,
      address: input.address.trim(),
      phone: input.phone ?? null,
      email: input.email ?? null,
      updatedAt: new Date(),
    };
    this.raiseConfigured();
  }

  private raiseConfigured(): void {
    this.raise(
      new CompanyConfigured(this._id, {
        name: this.props.name,
        vatNumber: this.props.vatNumber.value,
        vatRegime: this.props.vatRegime,
      }),
    );
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<CompanyProps> {
    return this.props;
  }
}
