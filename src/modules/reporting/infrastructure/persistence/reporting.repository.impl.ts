import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../core/infrastructure/persistence/prisma.service.js';
import type {
  InvoicingReportRow,
  OperatorPerformanceRow,
  PeriodFilter,
  ReportingRepository,
  SalesDashboardResult,
  SalesExportRow,
  StockReportRow,
  TopProductRow,
} from '../../domain/repositories/reporting.repository.js';

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Implementação Prisma do ReportingRepository (queries de agregação). */
@Injectable()
export class ReportingRepositoryImpl implements ReportingRepository {
  constructor(private readonly prisma: PrismaService) {}

  async salesDashboard(companyId: string, filter: PeriodFilter): Promise<SalesDashboardResult> {
    const where = this.completedWhere(companyId, filter);
    const [summary, byMethod] = await Promise.all([
      this.prisma.sale.aggregate({
        where,
        _sum: { total: true },
        _count: { _all: true },
      }),
      this.prisma.sale.groupBy({
        by: ['paymentMethod'],
        where,
        _sum: { total: true },
        _count: { _all: true },
      }),
    ]);
    const totalSales = round2(Number(summary._sum.total ?? 0));
    const saleCount = summary._count._all;
    return {
      totalSales,
      saleCount,
      averageTicket: saleCount > 0 ? round2(totalSales / saleCount) : 0,
      byPaymentMethod: byMethod.map((row) => ({
        method: row.paymentMethod,
        total: round2(Number(row._sum.total ?? 0)),
        count: row._count._all,
      })),
    };
  }

  async topProducts(
    companyId: string,
    filter: PeriodFilter,
    limit: number,
  ): Promise<TopProductRow[]> {
    const rows = await this.prisma.saleLine.groupBy({
      by: ['productCode', 'description'],
      where: { sale: this.completedWhere(companyId, filter) },
      _sum: { quantity: true, lineTotal: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: limit,
    });
    return rows.map((row) => ({
      productCode: row.productCode,
      description: row.description,
      quantitySold: Number(row._sum.quantity ?? 0),
      totalAmount: round2(Number(row._sum.lineTotal ?? 0)),
    }));
  }

  async operatorPerformance(
    companyId: string,
    filter: PeriodFilter,
  ): Promise<OperatorPerformanceRow[]> {
    const rows = await this.prisma.sale.groupBy({
      by: ['operatorId'],
      where: this.completedWhere(companyId, filter),
      _sum: { total: true },
      _count: { _all: true },
    });
    return rows
      .map((row) => {
        const totalSales = round2(Number(row._sum.total ?? 0));
        return {
          operatorId: row.operatorId,
          saleCount: row._count._all,
          totalSales,
          averageTicket: round2(totalSales / row._count._all),
        };
      })
      .sort((a, b) => b.totalSales - a.totalSales);
  }

  async stockReport(companyId: string): Promise<StockReportRow[]> {
    const [items, products] = await Promise.all([
      this.prisma.stockItem.findMany({ where: { companyId } }),
      this.prisma.product.findMany({ where: { companyId } }),
    ]);
    const productsById = new Map(products.map((p) => [p.id, p]));
    return items.map((item) => {
      const product = productsById.get(item.productId);
      const quantity = Number(item.quantity);
      const purchasePrice = Number(product?.purchasePrice ?? 0);
      return {
        productCode: product?.code ?? '',
        productName: product?.name ?? '',
        quantity,
        minQuantity: Number(item.minQuantity),
        purchasePrice,
        stockValue: round2(quantity * purchasePrice),
        belowMinimum: quantity <= Number(item.minQuantity),
      };
    });
  }

  async invoicingReport(companyId: string, filter: PeriodFilter): Promise<InvoicingReportRow[]> {
    const dateFilter =
      filter.fromDate || filter.toDate
        ? { gte: filter.fromDate, lte: filter.toDate }
        : undefined;
    const rows = await this.prisma.fiscalDocument.groupBy({
      by: ['documentType'],
      where: { companyId, ...(dateFilter ? { issuedAt: dateFilter } : {}) },
      _sum: { grossTotal: true, taxPayable: true },
      _count: { _all: true },
    });
    return rows.map((row) => ({
      documentType: row.documentType,
      count: row._count._all,
      grossTotal: round2(Number(row._sum.grossTotal ?? 0)),
      taxPayable: round2(Number(row._sum.taxPayable ?? 0)),
    }));
  }

  async salesExportRows(companyId: string, filter: PeriodFilter): Promise<SalesExportRow[]> {
    const rows = await this.prisma.sale.findMany({
      where: this.completedWhere(companyId, filter),
      orderBy: { createdAt: 'asc' },
    });
    return rows.map((row) => ({
      saleNumber: row.number,
      date: row.createdAt.toISOString().slice(0, 10),
      operatorId: row.operatorId,
      paymentMethod: row.paymentMethod,
      total: Number(row.total),
      status: row.status,
    }));
  }

  private completedWhere(companyId: string, filter: PeriodFilter): Record<string, unknown> {
    return {
      companyId,
      status: 'COMPLETED',
      ...(filter.fromDate || filter.toDate
        ? {
            createdAt: {
              ...(filter.fromDate ? { gte: filter.fromDate } : {}),
              ...(filter.toDate ? { lte: filter.toDate } : {}),
            },
          }
        : {}),
    };
  }
}
