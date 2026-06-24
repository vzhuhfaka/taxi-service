import { Entity, PrimaryGeneratedColumn, JoinColumn, ManyToOne } from 'typeorm';
import { Dispatcher } from '../../user/entities/dispatcher.entity';
import { Client } from './client.entity';

@Entity()
export class Message {
  @PrimaryGeneratedColumn({
    name: 'id_message',
  })
  idMessage: number;

  @ManyToOne(() => Client, (client) => client.messages)
  @JoinColumn({ name: 'id_client' })
  client: Client;

  @ManyToOne(() => Dispatcher, (dispatcher) => dispatcher.messages)
  @JoinColumn({ name: 'id_dispatcher' })
  dispatcher: Dispatcher;
}
