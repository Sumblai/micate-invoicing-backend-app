import { Injectable } from '@nestjs/common';
import { Prisma } from '../../../../../generated/prisma/client.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { UserStatus } from '../../../domain/enums/user-status.enum.js';
import type {
  UserCredentials,
  UserRepository,
} from '../../../domain/repositories/user.repository.js';
import type { AuthUser } from '../../../application/interfaces/auth-user.interface.js';
import type { UserFilter } from '../../../application/interfaces/user-filter.interface.js';
import {
  UserPersistenceMapper,
  type UserRowWithProfile,
} from '../mappers/user.persistence.mapper.js';

const AUTH_USER_INCLUDE = {
  profile: { select: { id: true, name: true, description: true, permissions: true } },
} as const;

/** Implementação Prisma do UserRepository. */
@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<User | null> {
    const row = await this.prisma.user.findFirst({ where: { id, companyId } });
    return row ? UserPersistenceMapper.toDomain(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { email } });
    return row ? UserPersistenceMapper.toDomain(row) : null;
  }

  async findCredentials(email: string): Promise<UserCredentials | null> {
    const row = await this.prisma.user.findUnique({
      where: { email },
      include: AUTH_USER_INCLUDE,
    });
    if (!row) return null;
    return {
      user: UserPersistenceMapper.toAuthUser(row as UserRowWithProfile),
      passwordHash: row.passwordHash,
    };
  }

  async findAuthUserById(id: string): Promise<AuthUser | null> {
    const row = await this.prisma.user.findUnique({
      where: { id },
      include: AUTH_USER_INCLUDE,
    });
    return row ? UserPersistenceMapper.toAuthUser(row as UserRowWithProfile) : null;
  }

  async findAuthUserByEmail(email: string): Promise<AuthUser | null> {
    const row = await this.prisma.user.findUnique({
      where: { email },
      include: AUTH_USER_INCLUDE,
    });
    return row ? UserPersistenceMapper.toAuthUser(row as UserRowWithProfile) : null;
  }

  async findAll(companyId: string, filter?: UserFilter): Promise<User[]> {
    const rows = await this.prisma.user.findMany({
      where: {
        companyId,
        ...(filter?.status === UserStatus.ACTIVE ? { active: true } : {}),
        ...(filter?.status === UserStatus.INACTIVE ? { active: false } : {}),
        ...(filter?.profileId ? { profileId: filter.profileId } : {}),
        ...(filter?.search
          ? {
              OR: [
                { name: { contains: filter.search, mode: 'insensitive' } },
                { email: { contains: filter.search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: 'asc' },
    });
    return rows.map((row) => UserPersistenceMapper.toDomain(row));
  }

  async save(user: User, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = UserPersistenceMapper.toPersistence(user);
    await tx.user.upsert({
      where: { id: user.id },
      create: { id: user.id, ...data, createdAt: user.state.createdAt },
      update: data,
    });
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: { passwordHash, updatedAt: new Date() },
    });
  }
}

