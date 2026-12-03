/** Input do use case ConfigureCompany (criação ou actualização). */
export interface ConfigureCompanyInput {
  readonly name: string;
  readonly vatNumber: string;
  readonly vatRegime: string;
  readonly address: string;
  readonly phone?: string;
  readonly email?: string;
}
