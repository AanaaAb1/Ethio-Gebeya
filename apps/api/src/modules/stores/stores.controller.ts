import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Role } from '@ethio-gebaya/database';

@ApiTags('Stores & Merchants')
@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Get()
  @ApiOperation({ summary: 'List all active marketplace stores' })
  async findAll(): Promise<any> {
    return this.storesService.findAllActiveStores();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get store details by slug' })
  async findBySlug(@Param('slug') slug: string): Promise<any> {
    return this.storesService.findBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a store for an existing seller account (Admins only)' })
  async create(@Body() dto: CreateStoreDto): Promise<any> {
    return this.storesService.createStore(dto.ownerId, dto);
  }
}
