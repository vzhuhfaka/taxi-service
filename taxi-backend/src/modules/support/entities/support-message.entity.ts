import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SupportTicket } from './support-ticket.entity';
import { User } from 'src/modules/user/entities/user.entity';

@Entity()
export class SupportMessage {
  @PrimaryGeneratedColumn({
    name: 'id_message',
  })
  idMessage: number;

  @Column({
    type: 'text',
  })
  text: string;

  @Column({
    type: 'boolean',
    name: 'is_read',
    default: false,
  })
  isRead: boolean;

  @Column({
    type: 'timestamp',
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @ManyToOne(() => SupportTicket, (ticket) => ticket.messages)
  @JoinColumn({ name: 'id_ticket' })
  ticket: SupportTicket;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  user: User;
}