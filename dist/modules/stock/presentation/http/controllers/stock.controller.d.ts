import { AdjustStockUseCase } from '../../../application/use-cases/adjust-stock/adjust-stock.use-case.js';
import { ListStockItemsUseCase } from '../../../application/use-cases/list-stock-items/list-stock-items.use-case.js';
import { ListStockMovementsUseCase } from '../../../application/use-cases/list-stock-movements/list-stock-movements.use-case.js';
import { RegisterStockMovementUseCase } from '../../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
import { SetMinimumQuantityUseCase } from '../../../application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js';
import { ListStockMovementsQueryDto } from '../dtos/requests/list-stock-movements.request.js';
import { AdjustStockDto, RegisterStockMovementDto, SetMinimumQuantityDto } from '../dtos/requests/stock.request.js';
import type { StockItemResponse, StockMovementResponse, StockMovementResultResponse } from '../dtos/responses/stock.response.js';
export declare class StockController {
    private readonly registerStockMovement;
    private readonly adjustStock;
    private readonly setMinimumQuantity;
    private readonly listStockItems;
    private readonly listStockMovements;
    constructor(registerStockMovement: RegisterStockMovementUseCase, adjustStock: AdjustStockUseCase, setMinimumQuantity: SetMinimumQuantityUseCase, listStockItems: ListStockItemsUseCase, listStockMovements: ListStockMovementsUseCase);
    listItems(): Promise<StockItemResponse[]>;
    listMovements(query: ListStockMovementsQueryDto): Promise<StockMovementResponse[]>;
    registerMovement(body: RegisterStockMovementDto): Promise<StockMovementResultResponse>;
    adjust(body: AdjustStockDto): Promise<StockMovementResultResponse>;
    setMinimum(body: SetMinimumQuantityDto): Promise<void>;
}
