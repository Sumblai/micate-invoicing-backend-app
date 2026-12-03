import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { AdjustStockUseCase } from '../../../application/use-cases/adjust-stock/adjust-stock.use-case.js';
import { ListStockItemsUseCase } from '../../../application/use-cases/list-stock-items/list-stock-items.use-case.js';
import { ListStockMovementsUseCase } from '../../../application/use-cases/list-stock-movements/list-stock-movements.use-case.js';
import { RegisterStockMovementUseCase } from '../../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
import { SetMinimumQuantityUseCase } from '../../../application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js';
import { ListStockMovementsQueryDto } from '../dtos/requests/list-stock-movements.request.js';
import {
  AdjustStockDto,
  RegisterStockMovementDto,
  SetMinimumQuantityDto,
} from '../dtos/requests/stock.request.js';
import type {
  StockItemResponse,
  StockMovementResponse,
  StockMovementResultResponse,
} from '../dtos/responses/stock.response.js';
import { StockPolicy } from '../policies/stock.policy.js';

/** Stock — níveis, movimentações, ajustes e inventário. */
@Controller('stock')
export class StockController {
  constructor(
    private readonly registerStockMovement: RegisterStockMovementUseCase,
    private readonly adjustStock: AdjustStockUseCase,
    private readonly setMinimumQuantity: SetMinimumQuantityUseCase,
    private readonly listStockItems: ListStockItemsUseCase,
    private readonly listStockMovements: ListStockMovementsUseCase,
  ) {}

  /** Posições de stock (consulta livre). */
  @Get('items')
  @Can.Anyone()
  async listItems(): Promise<StockItemResponse[]> {
    return this.listStockItems.execute();
  }

  /** Histórico de movimentações (consulta livre, com filtros). */
  @Get('movements')
  @Can.Anyone()
  async listMovements(
    @Query() query: ListStockMovementsQueryDto,
  ): Promise<StockMovementResponse[]> {
    return this.listStockMovements.execute({
      productId: query.productId,
      type: query.type,
      fromDate: query.fromDate,
      toDate: query.toDate,
    });
  }

  /** Registar entrada/saída de stock. */
  @Post('movements')
  @Can(StockPolicy, 'manage')
  async registerMovement(
    @Body() body: RegisterStockMovementDto,
  ): Promise<StockMovementResultResponse> {
    const result = await this.registerStockMovement.execute(body);
    return {
      movementId: result.movementId,
      resultingQuantity: result.resultingQuantity,
    };
  }

  /** Ajuste por contagem física (inventário). */
  @Post('adjustments')
  @HttpCode(200)
  @Can(StockPolicy, 'manage')
  async adjust(@Body() body: AdjustStockDto): Promise<StockMovementResultResponse> {
    const result = await this.adjustStock.execute(body);
    return {
      movementId: result.movementId,
      resultingQuantity: result.resultingQuantity,
    };
  }

  /** Definir stock mínimo (alertas). */
  @Post('minimum')
  @HttpCode(200)
  @Can(StockPolicy, 'manage')
  async setMinimum(@Body() body: SetMinimumQuantityDto): Promise<void> {
    await this.setMinimumQuantity.execute(body);
  }
}
