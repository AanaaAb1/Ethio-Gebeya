import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@ethio-gebaya/database';

export class RegisterDto {
  @ApiProperty({ example: 'buyer@gebaya.et', description: 'User email address' })
  @IsEmail({}, { message: 'Invalid email address format' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'SecurePassword123!', description: 'Password (min 8 chars)' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @ApiProperty({ example: 'Abebe Bikila', description: 'Full legal name' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: '+251911223344', required: false, description: 'Ethiopian Phone Number' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiProperty({ enum: Role, default: Role.BUYER, description: 'Role assigned upon registration' })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
