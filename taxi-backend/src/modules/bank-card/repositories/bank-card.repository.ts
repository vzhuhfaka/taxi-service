import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { BankCard } from '../entities/bank-card.entity';

@Injectable()
export class BankCardRepository extends Repository<BankCard> {
  constructor(private dataSource: DataSource) {
    super(BankCard, dataSource.createEntityManager());
  }

  async linkCard(clientId: number, cardNumber: string): Promise<BankCard> {
    const card = this.create({
      bankCardNumber: cardNumber,
      client: { idClient: clientId } as any,
    });
    return await this.save(card);
  }
}
