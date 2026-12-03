/** Response — estabelecimento registado na AGT. */
export interface EstablishmentResponse {
  readonly id: string;
  readonly companyId: string;
  readonly code: string;
  readonly name: string;
  readonly address: string;
  readonly active: boolean;
  readonly createdAt: Date;
}
