import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from 'src/modules/user/entities/user.entity';
import { BankCard } from 'src/modules/bank-card/entities/bank-card.entity';
import { Message } from './message.entity';
import { SupportTicket } from 'src/modules/support/entities/support-ticket.entity';

@Entity()
export class Client {
  @PrimaryGeneratedColumn({
    name: 'id_client',
  })
  idClient: number;

  @Column({
    type: 'numeric', 
    precision: 3,
    scale: 2,
    default: 5.00,
  })
  rating: number;

  @Column({
    type: 'varchar',
    name: 'pay_method',
  })
  payMethod: string;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  user: User;

  @OneToMany(() => BankCard, (bankCard) => bankCard.client)
  bankCards: BankCard[];

  @OneToMany(() => Message, (messages) => messages.client)
  messages: Message[];

  @OneToMany(() => SupportTicket, (ticket) => ticket.client)
  supportTickets: SupportTicket[];
}
