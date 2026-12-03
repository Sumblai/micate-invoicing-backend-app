import { Injectable } from '@nestjs/common';
import type {
  UnitOfWorkPort,
} from '../../application/ports/unit-of-work.port.js';
import type { TransactionContext } from '../../application/ports/transaction-context.js';
import { PrismaService } from './prisma.service.js';

/**
 * Unit of Work sobre Prisma — fornece um TransactionContext opaco
 * (o cliente de transacção) ao trabalho executado.
 */
@Injectable()
export class UnitOfWork implements UnitOfWorkPort {
  constructor(private readonly prisma: PrismaService) {}

  runInTransaction<T>(work: (ctx: TransactionContext) => Promise<T>): Promise<T> {
    return this.prisma.$transaction((tx) => work({ handle: tx }));
  }
}
