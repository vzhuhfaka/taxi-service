import { Controller, Get, Post, Patch, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { SupportService } from '../services/support.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateTicketDto } from '../dto/create-ticket.dto';
import { UpdateTicketStatusDto } from '../dto/update-ticket-status.dto';

@ApiTags('Support')
@Controller('support')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post('tickets')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Создать обращение в поддержку (клиентом)' })
  async createTicket(
    @Body() createTicketDto: CreateTicketDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.supportService.createTicket(createTicketDto, user);
  }

  @Get('tickets/:id/messages')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Получить историю сообщений клиента и диспетчера для тикета' })
  async getMessages(
    @Param('id', ParseIntPipe) idTicket: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.supportService.getTicketMessages(idTicket, user);
  }

  @Patch('tickets/:id/status')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Обновить статус тикета (диспетчером)' })
  async updateStatus(
    @Param('id', ParseIntPipe) idTicket: number,
    @Body() updateTicketStatusDto: UpdateTicketStatusDto,
  ) {
    return this.supportService.updateTicketStatus(idTicket, updateTicketStatusDto);
  }

  @Get('dispatchers/:dispatcherId/active-tickets')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Получить активные тикеты диспетчера' })
  async getActiveTickets(@Param('dispatcherId', ParseIntPipe) idDispatcher: number) {
    return this.supportService.getActiveDispatcherTickets(idDispatcher);
  }
}