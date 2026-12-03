/** Input do use case RequestFiscalSeries. */
export interface RequestFiscalSeriesInput {
  readonly documentType: string;
  readonly establishmentNumber?: string;
  readonly contingency?: boolean;
}

