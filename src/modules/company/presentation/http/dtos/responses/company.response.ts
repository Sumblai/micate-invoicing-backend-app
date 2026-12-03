/** Response — dados fiscais da empresa. */
export interface CompanyResponse {
  readonly id: string;
  readonly name: string;
  readonly vatNumber: string;
  readonly vatRegime: string;
  readonly address: string;
  readonly phone: string | null;
  readonly email: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
