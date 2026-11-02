import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WishlistService } from './wishlist.service';
import { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '@ethio-gebaya/database';
@ApiTags('Wishlist')
@Controller('wishlist')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.BUYER)
@ApiBearerAuth()
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Post()
  @ApiOperation({ summary: 'Toggle product in wishlist (Add/Remove)' })
  async toggleWishlistItem(@Request() req, @Body() dto: ToggleWishlistDto): Promise<any> {
    return this.wishlistService.toggleWishlistItem(req.user.sub, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all saved products in wishlist' })
  async getMyWishlist(@Request() req): Promise<any> {
    return this.wishlistService.getMyWishlist(req.user.sub);
  }
}
