import { Injectable } from '@nestjs/common';
import { InvalidFiscalDocumentException } from '../exceptions/invalid-fiscal-document.exception.js';

/** Taxa padrão de IVA em Angola. */
export const DEFAULT_VAT_RATE = 14;

export interface TaxLineInput {
  readonly quantity: number;
  readonly unitPrice: number;
  readonly discountAmount?: number;
  /** Percentagem de imposto (0–100). Vazio usa a taxa padrão. */
  readonly taxPercentage?: number;
  /** Isenção (motivo + norma legal) — taxa 0. */
  readonly taxExemptionCode?: string;
  readonly taxExemptionReason?: string;
}

export interface TaxLineResult {
  readonly quantity: number;
  readonly unitPrice: number;
  readonly discountAmount: number;
  readonly taxPercentage: number;
  readonly taxExemptionCode: string | null;
  readonly taxExemptionReason: string | null;
  /** Montante líquido da linha (sem impostos, líquido de descontos). */
  readonly netAmount: number;
  readonly taxAmount: number;
  readonly grossAmount: number;
}

export interface TaxTotals {
  readonly lines: TaxLineResult[];
  readonly netTotal: number;
  readonly taxPayable: number;
  readonly grossTotal: number;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Serviço de domínio — cálculo de impostos dos documentos fiscais.
 *
 * Preços do retalho com IVA **incluído** (preço de etiqueta): o motor
 * separa o valor líquido do imposto (`net = gross / (1 + taxa)`).
 * Isenções exigem código + motivo com norma legal (art. 10.º f) do DP 71/25).
 */
@Injectable()
export class TaxCalculatorService {
  calculate(lines: TaxLineInput[]): TaxTotals {
    const results: TaxLineResult[] = lines.map((line) => {
      const discount = line.discountAmount ?? 0;
      const grossAmount = round2(line.quantity * line.unitPrice - discount);

      const isExempt =
        line.taxExemptionReason !== undefined || line.taxExemptionCode !== undefined;
      const taxPercentage = isExempt ? 0 : (line.taxPercentage ?? DEFAULT_VAT_RATE);

      if (isExempt && !line.taxExemptionReason?.trim()) {
        throw new InvalidFiscalDocumentException(
          'A isenção de imposto exige motivo com indicação da norma legal ' +
            '(art. 10.º f) do DP 71/25)',
        );
      }

      const netAmount = round2(grossAmount / (1 + taxPercentage / 100));
      const taxAmount = round2(grossAmount - netAmount);

      return {
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        discountAmount: discount,
        taxPercentage,
        taxExemptionCode: line.taxExemptionCode ?? null,
        taxExemptionReason: line.taxExemptionReason ?? null,
        netAmount,
        taxAmount,
        grossAmount,
      };
    });

    return {
      lines: results,
      netTotal: round2(results.reduce((sum, l) => sum + l.netAmount, 0)),
      taxPayable: round2(results.reduce((sum, l) => sum + l.taxAmount, 0)),
      grossTotal: round2(results.reduce((sum, l) => sum + l.grossAmount, 0)),
    };
  }
}
