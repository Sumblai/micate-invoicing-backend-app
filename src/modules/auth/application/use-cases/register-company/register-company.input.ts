/** Input do use case RegisterCompany (auto-cadastro multi-empresa). */
export interface RegisterCompanyInput {
  readonly company: {
    readonly name: string;
    readonly vatNumber: string;
    readonly vatRegime: string;
    readonly address: string;
    readonly phone?: string;
    readonly email?: string;
  };
  readonly admin: {
    readonly name: string;
    readonly email: string;
    readonly password: string;
  };
}

export interface RegisterCompanyResult {
  readonly companyId: string;
}
