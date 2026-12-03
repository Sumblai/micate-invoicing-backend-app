import { Body, Controller, Get, Post } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { ProfileResponseMapper } from '../../../application/mappers/profile-response.mapper.js';
import { CreateProfileUseCase } from '../../../application/use-cases/create-profile/create-profile.use-case.js';
import { ListProfilesUseCase } from '../../../application/use-cases/list-profiles/list-profiles.use-case.js';
import { CreateProfileDto } from '../dtos/requests/create-profile.request.js';
import type { ProfileResponse } from '../dtos/responses/profile.response.js';
import { ProfilePolicy } from '../policies/profile.policy.js';

/** Gestão de perfis e permissões (RBAC). */
@Controller('profiles')
export class ProfilesController {
  constructor(
    private readonly createProfile: CreateProfileUseCase,
    private readonly listProfiles: ListProfilesUseCase,
  ) {}

  @Get()
  @Can(ProfilePolicy, 'manage')
  async list(): Promise<ProfileResponse[]> {
    const profiles = await this.listProfiles.execute();
    return ProfileResponseMapper.toResponseList(profiles);
  }

  @Post()
  @Can(ProfilePolicy, 'manage')
  async create(@Body() body: CreateProfileDto): Promise<ProfileResponse> {
    const profile = await this.createProfile.execute(body);
    return ProfileResponseMapper.toResponse(profile);
  }
}
