import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { SupportTicketRepository } from '../repositories/support-ticket.repository';
import { SupportMessageRepository } from '../repositories/support-message.repository';
import { ClientService } from 'src/modules/client/services/client.service';
import { CreateTicketDto } from '../dto/create-ticket.dto';
import { UpdateTicketStatusDto } from '../dto/update-ticket-status.dto';
import { SupportTicket } from '../entities/support-ticket.entity';
import { SupportMessage } from '../entities/support-message.entity';
import { DispatcherRepository } from '../repositories/dispatcher.repository';

@Injectable()
export class SupportService {
  constructor(
    private readonly ticketRepository: SupportTicketRepository,
    private readonly messageRepository: SupportMessageRepository,
    private readonly dispatcherRepository: DispatcherRepository,
    private readonly clientService: ClientService,
  ) {}

  async createTicket(dto: CreateTicketDto, user: { sub: number }): Promise<SupportTicket> {
    const client = await this.clientService.findByUserId(user.sub);
    if (!client) {
      throw new NotFoundException(`Профиль клиента для пользователя с ID ${user.sub} не найден`);
    }

    const dispatcher = await this.dispatcherRepository.findAvailableDispatcher();
    if (!dispatcher){
      throw new NotFoundException('Свободных диспетчеров нет')
    }

    return await this.ticketRepository.createTicket({
      description: dto.description,
      idClient: client.idClient,
      idOrder: dto.idOrder,
      idDispatcher: dispatcher.idDispatcher,
    });
  }

  async getTicketMessages(idTicket: number, user: { sub: number }): Promise<SupportMessage[]> {
    const ticket = await this.ticketRepository.findTicketById(idTicket);
    if (!ticket) {
      throw new NotFoundException(`Обращение с ID ${idTicket} не найдено`);
    }

    return await this.messageRepository.findMessagesByTicketId(idTicket);
  }

  async updateTicketStatus(idTicket: number, dto: UpdateTicketStatusDto): Promise<SupportTicket | null> {
    const ticket = await this.ticketRepository.findTicketById(idTicket);
    if (!ticket) {
      throw new NotFoundException(`Обращение с ID ${idTicket} не найдено`);
    }

    return await this.ticketRepository.updateStatus(idTicket, dto.status);
  }

  async assignTicketToDispatcher(idTicket: number, idDispatcher: number): Promise<SupportTicket | null> {
    const ticket = await this.ticketRepository.findTicketById(idTicket);
    if (!ticket) {
      throw new NotFoundException(`Обращение с ID ${idTicket} не найдено`);
    }

    return await this.ticketRepository.assignDispatcher(idTicket, idDispatcher);
  }

  async getActiveDispatcherTickets(idDispatcher: number): Promise<SupportTicket[]> {
    return await this.ticketRepository.findActiveTicketsByDispatcher(idDispatcher);
  }
}