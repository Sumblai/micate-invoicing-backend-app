import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { ListProductsUseCase } from '../../../../catalog/application/use-cases/list-products/list-products.use-case.js';
import { ListStockItemsUseCase } from '../../../../stock/application/use-cases/list-stock-items/list-stock-items.use-case.js';
import { ProductType } from '../../../../catalog/domain/enums/product-type.enum.js';
import {
  SAFT_GENERATOR,
  type SaftGenerator,
} from '../../interfaces/generator-ports.interface.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

export interface GenerateSaftInput {
  /** inventory — ficheiro de inventário (até 15/02); invoicing — facturação. */
  readonly kind: 'inventory' | 'invoicing';
  readonly year?: number;
}

export interface GenerateSaftResult {
  readonly filename: string;
  readonly xml: string;
}

/**
 * Use Case — geração dos ficheiros SAF-T(AO) (art. 24.º e 25.º do DP 71/25):
 * - `inventory`: StockHeader + Stock a 31/12 (submissão até 15 de Fevereiro);
 * - `invoicing`: AuditFile com os documentos do exercício (até 10 de Abril).
 */
@Injectable()
export class GenerateSaftUseCase
  implements UseCase<GenerateSaftInput, GenerateSaftResult>
{
  constructor(
    @Inject(SAFT_GENERATOR) private readonly saft: SaftGenerator,
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    private readonly findCompany: FindCompanyUseCase,
    private readonly listStockItems: ListStockItemsUseCase,
    private readonly listProducts: ListProductsUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: GenerateSaftInput): Promise<GenerateSaftResult> {
    const companyId = this.context.requireUser().companyId;
    const company = await this.findCompany.execute(companyId);
    const year = input.year ?? new Date().getFullYear() - 1;

    if (input.kind === 'inventory') {
      const [items, products] = await Promise.all([
        this.listStockItems.execute(),
        this.listProducts.execute(),
      ]);
      const productsById = new Map(products.map((p) => [p.id, p]));

      const xml = this.saft.generateInventoryXml({
        taxRegistrationNumber: company.state.vatNumber.value,
        companyName: company.state.name,
        fiscalYear: year,
        costingMethod: 'FIFO',
        items: items.map((item) => {
          const product = productsById.get(item.productId);
          return {
            productType: product?.state.productType ?? ProductType.MERCHANDISE,
            productCode: item.productCode,
            productDescription: item.productName,
            quantity: item.quantity,
            unitOfMeasure: product?.state.unitOfMeasure ?? 'UN',
            value: round2(item.quantity * (product?.state.purchasePrice.value ?? 0)),
          };
        }),
      });
      return {
        filename: `saft-inventario-${year}.xml`,
        xml,
      };
    }

    const all = await this.documents.findAll(companyId, {
      fromDate: new Date(`${year}-01-01`),
      toDate: new Date(`${year}-12-31`),
    });
    const xml = this.saft.generateInvoicingXml({
      taxRegistrationNumber: company.state.vatNumber.value,
      companyName: company.state.name,
      fiscalYear: year,
      startDate: `${year}-01-01`,
      endDate: `${year}-12-31`,
      documents: all.map((doc) => ({
        documentNo: doc.state.documentNo.value,
        documentType: doc.state.documentType,
        documentDate: doc.state.documentDate.toISOString().slice(0, 10),
        customerTaxID: doc.state.customerTaxID,
        grossTotal: doc.state.grossTotal,
        taxPayable: doc.state.taxPayable,
        netTotal: doc.state.netTotal,
      })),
    });
    return { filename: `saft-facturacao-${year}.xml`, xml };
  }
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

