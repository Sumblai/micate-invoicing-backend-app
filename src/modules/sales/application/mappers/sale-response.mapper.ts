import type { Sale } from '../../domain/entities/sale.entity.js';
import type { SaleResponse } from '../../presentation/http/dtos/responses/sale.response.js';

/** Mapper — entidade Sale → resposta da API. */
export class SaleResponseMapper {
  static toResponse(sale: Sale): SaleResponse {
    const state = sale.state;
    return {
      id: sale.id,
      number: state.number,
      operatorId: state.operatorId,
      customerId: state.customerId,
      status: state.status,
      lines: state.lines.map((line) => ({
        productId: line.productId,
        productCode: line.productCode,
        description: line.description,
        quantity: line.quantity.value,
        unitPrice: line.unitPrice.value,
        discountPercentage: line.discountPercentage.value,
        lineTotal: line.lineTotal.value,
      })),
      subtotal: state.subtotal.value,
      discountTotal: state.discountTotal.value,
      total: state.total.value,
      paymentMethod: state.paymentMethod,
      amountPaid: state.amountPaid.value,
      changeGiven: state.changeGiven.value,
      createdAt: state.createdAt,
    };
  }

  static toResponseList(sales: Sale[]): SaleResponse[] {
    return sales.map((sale) => this.toResponse(sale));
  }
}
