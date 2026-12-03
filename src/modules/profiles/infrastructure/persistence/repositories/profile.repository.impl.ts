import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import type { ProfileRepository } from '../../../domain/repositories/profile.repository.js';
import { ProfilePersistenceMapper } from '../mappers/profile.persistence.mapper.js';

/** Implementação Prisma do ProfileRepository. */
@Injectable()
export class ProfileRepositoryImpl implements ProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Profile | null> {
    const row = await this.prisma.profile.findUnique({ where: { id } });
    return row ? ProfilePersistenceMapper.toDomain(row) : null;
  }

  async findByName(name: string): Promise<Profile | null> {
    const row = await this.prisma.profile.findUnique({ where: { name } });
    return row ? ProfilePersistenceMapper.toDomain(row) : null;
  }

  async findAll(): Promise<Profile[]> {
    const rows = await this.prisma.profile.findMany({
      orderBy: { name: 'asc' },
    });
    return rows.map((row) => ProfilePersistenceMapper.toDomain(row));
  }

  async save(profile: Profile): Promise<void> {
    const data = ProfilePersistenceMapper.toPersistence(profile);
    await this.prisma.profile.upsert({
      where: { id: profile.id },
      create: { id: profile.id, ...data },
      update: data,
    });
  }
}

