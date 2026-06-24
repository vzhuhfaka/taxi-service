import { Controller, Get, Post, Body, UseGuards, Patch } from '@nestjs/common';
import { DriverService } from '../services/driver.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CreateDriverDto } from '../dto/create-driver.dto';
import { UpdateDriverStatusDto } from '../dto/update-driver-status.dto';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';

@ApiTags('Driver')
@Controller('drivers')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async getProfile(@CurrentUser() user: { sub: number; email: string }) {
    return this.driverService.findByUserId(user.sub);
  }

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  create(
    @Body() createDriverDto: CreateDriverDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.driverService.create(createDriverDto, user);
  }

  @Patch('status')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  updateStatus(
    @Body() updateDriverStatusDto: UpdateDriverStatusDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.driverService.updateStatus(updateDriverStatusDto, user.sub);
  }
}
