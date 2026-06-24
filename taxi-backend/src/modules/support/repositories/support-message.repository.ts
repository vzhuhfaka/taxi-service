import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { SupportMessage } from '../entities/support-message.entity';
import { ICreateMessageDbInput } from '../interfaces/create-message-db.interface';

@Injectable()
export class SupportMessageRepository extends Repository<SupportMessage> {
  constructor(private dataSource: DataSource) {
    super(SupportMessage, dataSource.createEntityManager());
  }

  async createMessage(input: ICreateMessageDbInput): Promise<SupportMessage> {
    const message = this.create({
      text: input.text,
      ticket: { idTicket: input.idTicket },
      user: { idUser: input.idUser },
    });
    return await this.save(message);
  }

  async findMessagesByTicketId(idTicket: number): Promise<SupportMessage[]> {
    return await this.find({
      where: { ticket: { idTicket } },
      relations: ['user'],
      order: { createdAt: 'ASC' },
    });
  }
}