import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WishlistService } from './wishlist.service';
import { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
@ApiTags('Wishlist')
@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Post()
  @ApiOperation({ summary: 'Toggle product in wishlist (Add/Remove)' })
  async toggleWishlistItem(@Request() req, @Body() dto: ToggleWishlistDto): Promise<any> {
    const userId = req.user?.sub || 'buyer-demo-id';
    return this.wishlistService.toggleWishlistItem(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all saved products in wishlist' })
  async getMyWishlist(@Request() req): Promise<any> {
    const userId = req.user?.sub || 'buyer-demo-id';
    return this.wishlistService.getMyWishlist(userId);
  }
}
