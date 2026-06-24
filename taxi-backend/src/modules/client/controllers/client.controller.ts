import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { ClientService } from '../services/client.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CreateClientDto } from '../dto/create-client.dto';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UpdatePayMethodDto } from '../dto/update-pay-method.dto';

@Controller('clients')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async getProfile(@CurrentUser() user: { sub: number; email: string }) {
    return this.clientService.findByUserId(user.sub);
  }

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  create(
    @Body() createClientDto: CreateClientDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.clientService.create(createClientDto, user);
  }

  @Patch()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  updatePayMethod(
    @Body() updatePayMethodDto: UpdatePayMethodDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.clientService.updatePayMethod(updatePayMethodDto, user.sub);
  }
}
