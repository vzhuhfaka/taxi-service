import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Client } from 'src/modules/client/entities/client.entity';
import { Dispatcher } from './dispatcher.entity';
import { Order } from 'src/modules/order/entities/order.entity';
import { SupportMessage } from './support-message.entity';

@Entity()
export class SupportTicket {
  @PrimaryGeneratedColumn({
    name: 'id_ticket',
  })
  idTicket: number;

  @Column({
    type: 'varchar',
    length: 255,
    name: 'description',
  })
  description: string;

  @Column({
    type: 'varchar',
    length: 50,
    default: 'pending',
  })
  status: string; // pending, in_progress, resolved, closed

  @Column({
    type: 'timestamp',
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    name: 'updated_at',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @ManyToOne(() => Client)
  @JoinColumn({ name: 'id_client' })
  client: Client;

  @ManyToOne(() => Dispatcher, (dispatcher) => dispatcher.supportTickets)
  @JoinColumn({ name: 'id_dispatcher' })
  dispatcher: Dispatcher;

  // Оставляем nullable, так как тикет может быть создан просто по общему вопросу, а не по конкретному заказу
  @ManyToOne(() => Order, { nullable: true })
  @JoinColumn({ name: 'id_order' })
  order: Order;

  @OneToMany(() => SupportMessage, (message) => message.ticket)
  messages: SupportMessage[];
}