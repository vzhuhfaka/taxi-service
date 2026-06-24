import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsPositive,
  IsDateString,
  Min,
} from 'class-validator';
import { Tariff } from './tariff.entity';
import { Client } from 'src/modules/client/entities/client.entity';
import { Driver } from 'src/modules/driver/entities/driver.entity';
import { SupportTicket } from 'src/modules/support/entities/support-ticket.entity';

@Entity()
export class Order {
  @PrimaryGeneratedColumn({ name: 'id_order' })
  idOrder: number;

  @ManyToOne(() => Tariff)
  @JoinColumn({ name: 'id_tariff' })
  tariff: Tariff;

  @ManyToOne(() => Client)
  @JoinColumn({ name: 'id_client' })
  client: Client;

  @ManyToOne(() => Driver, { nullable: true }) // Водитель появляется, когда заказ принят
  @JoinColumn({ name: 'id_driver' })
  driver: Driver | null;

  @OneToMany(() => SupportTicket, (ticket) => ticket.order)
  supportTickets: SupportTicket[];

  // created_by (клиент/диспетчер)
  @Column({
    type: 'varchar',
    name: 'created_by',
  })
  @IsNotEmpty()
  createdBy: string;

  // Дистанция(км)
  @Column({
    type: 'decimal',
    precision: 6,
    scale: 2,
  })
  @IsNumber()
  @IsPositive()
  distance: number;

  // Статус машины
  @Column({
    type: 'varchar',
    name: 'car_status',
  })
  @IsNotEmpty()
  carStatus: string;

  // Базовая стоимость
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'base_price',
  })
  @IsNumber()
  @Min(0)
  basePrice: number;

  // Финальная стоимость
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'final_price',
  })
  @IsNumber()
  @Min(0)
  finalPrice: number;

  // Штраф за ожидание
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    name: 'waiting_fine',
  })
  @IsNumber()
  @Min(0)
  waitingFine: number;

  // Время создания заказа
  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  @IsDateString()
  createdAt: Date;

  // Время, когда водитель приехал на место подачи
  @Column({
    type: 'timestamp',
    nullable: true,
    name: 'arrived_at',
  })
  arrivedAt: Date;

  // Время начала самой поездки (когда клиент сел)
  @Column({
    type: 'timestamp',
    nullable: true,
    name: 'started_at',
  })
  startedAt: Date;

  // Время завершения заказа
  @Column({
    type: 'timestamp',
    nullable: true,
    name: 'completed_at',
  })
  @IsDateString()
  completedAt: Date;

  // Пункт отправления
  @Column({
    type: 'varchar',
    name: 'departure_point',
  })
  @IsString()
  @IsNotEmpty()
  departurePoint: string;

  // Пункт назначения
  @Column({
    type: 'varchar',
    name: 'destination_point',
  })
  @IsString()
  @IsNotEmpty()
  destinationPoint: string;

  // 1Статус (самого заказа, например: 'created', 'in_progress', 'done')
  @Column({ type: 'varchar' })
  @IsString()
  @IsNotEmpty()
  status: string;
}
