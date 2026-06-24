import { User } from 'src/modules/user/entities/user.entity';
import { SupportTicket } from 'src/modules/support/entities/support-ticket.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Dispatcher {
  @PrimaryGeneratedColumn({
    name: 'id_dispatcher',
  })
  idDispatcher: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  user: User;

  @OneToMany(() => SupportTicket, (ticket) => ticket.dispatcher)
  supportTickets: SupportTicket[];

  @Column({
    type: 'varchar',
  })
  status: string; // active, inactive
}
