import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import type { ProfileRepository } from '../../../domain/repositories/profile.repository.js';
export declare class ProfileRepositoryImpl implements ProfileRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<Profile | null>;
    findByName(name: string): Promise<Profile | null>;
    findAll(): Promise<Profile[]>;
    save(profile: Profile): Promise<void>;
}
