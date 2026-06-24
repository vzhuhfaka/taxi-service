import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Client } from 'src/modules/client/entities/client.entity';

@Entity()
export class BankCard {
  @PrimaryGeneratedColumn({
    name: 'id_bank_card',
  })
  idBankCard: number;

  @Column({
    type: 'varchar',
    length: 16,
    name: 'bank_card_number',
  })
  bankCardNumber: string;

  @ManyToOne(() => Client, (client) => client.bankCards)
  @JoinColumn({ name: 'id_client' })
  client: Client;
}
