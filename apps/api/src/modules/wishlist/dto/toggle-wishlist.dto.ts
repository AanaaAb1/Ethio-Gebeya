import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ToggleWishlistDto {
  @ApiProperty({ example: 'prod-uuid', description: 'Product ID to add or remove from wishlist' })
  @IsString()
  @IsNotEmpty()
  productId: string;
}
