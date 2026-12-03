/** Input dos use cases de relatórios (filtro de período). */
export interface ReportPeriodInput {
  readonly fromDate?: Date;
  readonly toDate?: Date;
  readonly limit?: number;
}

