import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import type { SaleFilter } from '../../interfaces/sale-filter.interface.js';
import {
  SALE_REPOSITORY,
  type SaleRepository,
} from '../../../domain/repositories/sale.repository.js';

/** Use Case — listar vendas com filtros opcionais (operador, período). */
@Injectable()
export class ListSalesUseCase implements UseCase<SaleFilter, Sale[]> {
  constructor(
    @Inject(SALE_REPOSITORY) private readonly sales: SaleRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(filter?: SaleFilter): Promise<Sale[]> {
    const companyId = this.context.requireUser().companyId;
    return this.sales.findAll(companyId, filter);
  }
}
