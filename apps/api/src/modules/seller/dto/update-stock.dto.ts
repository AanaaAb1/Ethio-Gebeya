import { IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStockDto {
  @ApiProperty({ example: 100 })
  @IsInt()
  @Min(0)
  stock: number;
}
