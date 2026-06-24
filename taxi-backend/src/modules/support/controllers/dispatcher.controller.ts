import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { DispatcherService } from '../services/dispatcher.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateDispatcherDto } from '../dto/create-dispatcher.dto';

@ApiTags('Dispatcher')
@Controller('dispatchers')
export class DispatcherController {
  constructor(private readonly dispatcherService: DispatcherService) {}

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth') 
  @ApiOperation({ summary: 'Создать профиль диспетчера для текущего User' })
  async create(
    @Body() dto: CreateDispatcherDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.dispatcherService.create(dto, user.sub);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Получить профиль текущего диспетчера' })
  async getProfile(@CurrentUser() user: { sub: number; email: string }) {
    return this.dispatcherService.findByUserId(user.sub);
  }
}