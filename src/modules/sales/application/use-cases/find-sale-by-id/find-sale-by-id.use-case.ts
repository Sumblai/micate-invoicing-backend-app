import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import { SaleNotFoundException } from '../../../domain/exceptions/sale-not-found.exception.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../domain/repositories/sale.repository.js';

export interface FindSaleByIdInput {
  readonly id: string;
  /** Empresa (tenant); quando omitido, usa a do utilizador autenticado. */
  readonly companyId?: string;
}

/** Use Case — obter uma venda pelo id (isolada por empresa). */
@Injectable()
export class FindSaleByIdUseCase implements UseCase<FindSaleByIdInput, Sale> {
  constructor(
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: FindSaleByIdInput): Promise<Sale> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const sale = await this.sales.findById(input.id, companyId);
    if (!sale) throw new SaleNotFoundException(input.id);
    return sale;
  }
}
