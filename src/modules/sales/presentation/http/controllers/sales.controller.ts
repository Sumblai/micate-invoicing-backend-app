import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { SaleResponseMapper } from '../../../application/mappers/sale-response.mapper.js';
import { CancelSaleUseCase } from '../../../application/use-cases/cancel-sale/cancel-sale.use-case.js';
import { FindSaleByIdUseCase } from '../../../application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js';
import { ListSalesUseCase } from '../../../application/use-cases/list-sales/list-sales.use-case.js';
import { RegisterSaleUseCase } from '../../../application/use-cases/register-sale/register-sale.use-case.js';
import { ListSalesQueryDto } from '../dtos/requests/list-sales.request.js';
import {
  CancelSaleDto,
  RegisterSaleDto,
} from '../dtos/requests/register-sale.request.js';
import type { SaleResponse } from '../dtos/responses/sale.response.js';
import { SalePolicy } from '../policies/sale.policy.js';

/** Vendas do ponto de venda (POS) — isoladas por empresa. */
@Controller('sales')
export class SalesController {
  constructor(
    private readonly registerSale: RegisterSaleUseCase,
    private readonly findSaleById: FindSaleByIdUseCase,
    private readonly listSales: ListSalesUseCase,
    private readonly cancelSale: CancelSaleUseCase,
  ) {}

  @Get()
  @Can.Anyone()
  async list(@Query() query: ListSalesQueryDto): Promise<SaleResponse[]> {
    const sales = await this.listSales.execute({
      operatorId: query.operatorId,
      fromDate: query.fromDate,
      toDate: query.toDate,
    });
    return SaleResponseMapper.toResponseList(sales);
  }

  @Post()
  @Can(SalePolicy, 'register')
  async register(@Body() body: RegisterSaleDto): Promise<SaleResponse> {
    const sale = await this.registerSale.execute(body);
    return SaleResponseMapper.toResponse(sale);
  }

  @Get(':id')
  @Can.Anyone()
  async get(@Param('id', ParseUUIDPipe) id: string): Promise<SaleResponse> {
    const sale = await this.findSaleById.execute({ id });
    return SaleResponseMapper.toResponse(sale);
  }

  @Post(':id/cancel')
  @HttpCode(200)
  @Can(SalePolicy, 'manage')
  async cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: CancelSaleDto,
  ): Promise<SaleResponse> {
    const sale = await this.cancelSale.execute({ id, reason: body.reason });
    return SaleResponseMapper.toResponse(sale);
  }
}
