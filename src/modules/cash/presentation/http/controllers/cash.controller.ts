import { Body, Controller, Get, HttpCode, Post, Query } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { CashResponseMapper } from '../../../application/mappers/cash-response.mapper.js';
import { CloseCashRegisterUseCase } from '../../../application/use-cases/close-cash-register/close-cash-register.use-case.js';
import { GetCashSummaryUseCase } from '../../../application/use-cases/get-cash-summary/get-cash-summary.use-case.js';
import { ListCashMovementsUseCase } from '../../../application/use-cases/list-cash-movements/list-cash-movements.use-case.js';
import { OpenCashRegisterUseCase } from '../../../application/use-cases/open-cash-register/open-cash-register.use-case.js';
import { RegisterCashMovementUseCase } from '../../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
import {
  CloseCashRegisterDto,
  OpenCashRegisterDto,
  RegisterCashMovementDto,
} from '../dtos/requests/cash.request.js';
import type {
  CashMovementResponse,
  CashRegisterResponse,
} from '../dtos/responses/cash.response.js';
import { CashPolicy } from '../policies/cash.policy.js';

/** Caixa e gestão financeira. */
@Controller('cash')
export class CashController {
  constructor(
    private readonly openCashRegister: OpenCashRegisterUseCase,
    private readonly closeCashRegister: CloseCashRegisterUseCase,
    private readonly registerCashMovement: RegisterCashMovementUseCase,
    private readonly listCashMovements: ListCashMovementsUseCase,
    private readonly getCashSummary: GetCashSummaryUseCase,
  ) {}

  @Post('registers/open')
  @Can(CashPolicy, 'manage')
  async open(@Body() body: OpenCashRegisterDto): Promise<CashRegisterResponse> {
    const register = await this.openCashRegister.execute(body);
    return CashResponseMapper.toRegisterResponse(register);
  }

  @Post('registers/close')
  @HttpCode(200)
  @Can(CashPolicy, 'manage')
  async close(
    @Body() body: CloseCashRegisterDto,
  ): Promise<CashRegisterResponse> {
    const register = await this.closeCashRegister.execute(body);
    return CashResponseMapper.toRegisterResponse(register);
  }

  @Post('movements')
  @Can(CashPolicy, 'manage')
  async registerMovement(
    @Body() body: RegisterCashMovementDto,
  ): Promise<CashMovementResponse> {
    const movement = await this.registerCashMovement.execute(body);
    return CashResponseMapper.toMovementResponse(movement);
  }

  @Get('movements')
  @Can.Anyone()
  async listMovements(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('kind') kind?: string,
  ): Promise<CashMovementResponse[]> {
    const movements = await this.listCashMovements.execute({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      kind,
    });
    return CashResponseMapper.toMovementResponseList(movements);
  }

  /** Resumo financeiro: receitas, despesas, saldo e lucro bruto estimado. */
  @Get('summary')
  @Can.Anyone()
  summary(
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.getCashSummary.execute({
      fromDate: fromDate ? new Date(fromDate) : undefined,
      toDate: toDate ? new Date(toDate) : undefined,
    });
  }
}
