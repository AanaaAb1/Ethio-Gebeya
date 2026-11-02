import { Controller, Get, Patch, Post, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateAddressDto } from './dto/create-address.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Users & Addresses')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile and addresses' })
  async getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.sub);
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update user profile details' })
  async updateProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.sub, dto);
  }

  @Get('addresses')
  @ApiOperation({ summary: 'Get all delivery addresses for user' })
  async getAddresses(@Req() req: any) {
    return this.usersService.getAddresses(req.user.sub);
  }

  @Post('addresses')
  @ApiOperation({ summary: 'Add a new delivery address' })
  async addAddress(@Req() req: any, @Body() dto: CreateAddressDto) {
    return this.usersService.addAddress(req.user.sub, dto);
  }

  @Delete('addresses/:id')
  @ApiOperation({ summary: 'Remove a delivery address' })
  async removeAddress(@Req() req: any, @Param('id') addressId: string) {
    return this.usersService.removeAddress(req.user.sub, addressId);
  }
}
