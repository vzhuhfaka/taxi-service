import { Order } from 'src/modules/order/entities/order.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class DriverReview {
  @PrimaryGeneratedColumn({ name: 'id_driver_review' })
  idDriverReview: number;

  @OneToOne(() => Order)
  @JoinColumn({ name: 'id_order' })
  order: Order;

  @Column({
    type: 'int',
  })
  rating: number;

  @Column({
    type: 'text',
  })
  comment: string;

  @Column({
    type: 'timestamp',
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;
}
