import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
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
  @UseGuards(RolesGuard)
  @Roles(Role.SELLER, Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new merchant store (Sellers / Admins only)' })
  async create(@Request() req: any, @Body() dto: CreateStoreDto): Promise<any> {
    // req.user contains JWT Payload (sub = userId)
    return this.storesService.createStore(req.user?.sub || 'dev-user-id', dto);
  }
}
