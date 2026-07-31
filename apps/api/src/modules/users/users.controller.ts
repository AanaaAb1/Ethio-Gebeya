import { Controller, Get, Patch, Post, Delete, Body, Param, Req } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateAddressDto } from './dto/create-address.dto';

@ApiTags('Users & Addresses')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile and addresses' })
  async getProfile(@Req() req: any) {
    const userId = req.user?.id || 'mock-buyer-user-id';
    return this.usersService.getProfile(userId);
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update user profile details' })
  async updateProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    const userId = req.user?.id || 'mock-buyer-user-id';
    return this.usersService.updateProfile(userId, dto);
  }

  @Get('addresses')
  @ApiOperation({ summary: 'Get all delivery addresses for user' })
  async getAddresses(@Req() req: any) {
    const userId = req.user?.id || 'mock-buyer-user-id';
    return this.usersService.getAddresses(userId);
  }

  @Post('addresses')
  @ApiOperation({ summary: 'Add a new delivery address' })
  async addAddress(@Req() req: any, @Body() dto: CreateAddressDto) {
    const userId = req.user?.id || 'mock-buyer-user-id';
    return this.usersService.addAddress(userId, dto);
  }

  @Delete('addresses/:id')
  @ApiOperation({ summary: 'Remove a delivery address' })
  async removeAddress(@Req() req: any, @Param('id') addressId: string) {
    const userId = req.user?.id || 'mock-buyer-user-id';
    return this.usersService.removeAddress(userId, addressId);
  }
}
