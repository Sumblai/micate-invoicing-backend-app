import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  REPORTING_REPOSITORY,
  type ReportingRepository,
} from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';

export interface ExportCsvResult {
  readonly filename: string;
  readonly csv: string;
}

/**
 * Use Case — exportação de vendas em CSV (compatível com Excel).
 * Nota: a exportação PDF faz-se via impressão do relatório no frontend
 * (endpoint com layout para impressão).
 */
@Injectable()
export class ExportSalesCsvUseCase
  implements UseCase<ReportPeriodInput, ExportCsvResult>
{
  constructor(
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: ReportPeriodInput): Promise<ExportCsvResult> {
    const companyId = this.context.requireUser().companyId;
    const rows = await this.reporting.salesExportRows(companyId, input);
    const header = 'Numero;Data;Operador;MetodoPagamento;Total;Estado';
    const lines = rows.map((row) =>
      [
        row.saleNumber,
        row.date,
        row.operatorId,
        row.paymentMethod,
        row.total.toFixed(2),
        row.status,
      ].join(';'),
    );
    // BOM UTF-8 para o Excel abrir correctamente os caracteres portugueses.
    const csv = '\uFEFF' + [header, ...lines].join('\r\n');
    return { filename: 'relatorio-vendas.csv', csv };
  }
}

