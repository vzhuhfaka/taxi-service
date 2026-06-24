import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { SupportTicket } from '../entities/support-ticket.entity';
import { ICreateTicketDbInput } from '../interfaces/create-ticket-db.interface';

@Injectable()
export class SupportTicketRepository extends Repository<SupportTicket> {
  constructor(private dataSource: DataSource) {
    super(SupportTicket, dataSource.createEntityManager());
  }

  async createTicket(input: ICreateTicketDbInput): Promise<SupportTicket> {
    const ticket = this.create({
      description: input.description,
      client: { idClient: input.idClient },
      order: input.idOrder ? { idOrder: input.idOrder } : undefined,
      dispatcher: { idDispatcher: input.idDispatcher }
    });
    return await this.save(ticket);
  }

  async findTicketById(idTicket: number): Promise<SupportTicket | null> {
    return await this.findOne({
      where: { idTicket },
      relations: ['client', 'dispatcher', 'order'],
    });
  }

  async updateStatus(idTicket: number, status: string): Promise<SupportTicket | null> {
    await this.update({ idTicket }, { status });
    return await this.findTicketById(idTicket);
  }

  async assignDispatcher(idTicket: number, idDispatcher: number): Promise<SupportTicket | null> {
    await this.update({ idTicket }, { dispatcher: { idDispatcher } });
    return await this.findTicketById(idTicket);
  }

  async findActiveTicketsByDispatcher(idDispatcher: number): Promise<SupportTicket[]> {
    return await this.find({
      where: { dispatcher: { idDispatcher }, status: 'in_progress' },
      relations: ['client', 'order'],
    });
  }
}