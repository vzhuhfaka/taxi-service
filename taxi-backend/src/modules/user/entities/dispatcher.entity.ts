import {
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity';
import { Message } from '../../client/entities/message.entity';

@Entity()
export class Dispatcher {
  @PrimaryGeneratedColumn({
    name: 'id_dispatcher',
  })
  idDispathcer: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  user: User;

  @OneToMany(() => Message, (message) => message.dispatcher)
  messages: Message[];
}
