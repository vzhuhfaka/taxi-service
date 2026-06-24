import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { TariffService } from '../services/tariff.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CreateTariffDto } from '../dto/create-tarif.dto';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('tariffs')
export class TariffController {
  constructor(private readonly tariffService: TariffService) {}

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  createTariff(@Body() createTariffDto: CreateTariffDto) {
    return this.tariffService.createTariff(createTariffDto);
  }
}
