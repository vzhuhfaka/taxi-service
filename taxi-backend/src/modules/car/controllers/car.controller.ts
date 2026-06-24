import { Controller, Get, Post, Patch, Body, UseGuards } from '@nestjs/common';
import { CarService } from '../services/car.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CreateCarDto } from '../dto/create-car.dto';
import { UpdateCarStatusDto } from '../dto/update-car-status.dto';
import { UpdateGeopositionDto } from '../dto/update-geoposition.dto';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Car & Geoposition')
@Controller('cars')
@UseGuards(AuthGuard)
@ApiBearerAuth('JWT-auth')
export class CarController {
  constructor(private readonly carService: CarService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async getMyCar(@CurrentUser() user: { sub: number; email: string }) {
    return this.carService.getMyCar(user.sub);
  }

  @Post('')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async registerCar(
    @Body() createCarDto: CreateCarDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.carService.create(createCarDto, user.sub);
  }

  @Post('geoposition')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async updateGeoposition(
    @Body() updateGeopositionDto: UpdateGeopositionDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.carService.updateGeoposition(updateGeopositionDto, user.sub);
  }
}
