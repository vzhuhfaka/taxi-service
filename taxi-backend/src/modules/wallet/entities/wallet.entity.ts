import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Driver } from 'src/modules/driver/entities/driver.entity';
import { Transaction_ } from './transaction.entity';

@Entity()
export class Wallet {
  @PrimaryGeneratedColumn({
    name: 'id_wallet',
  })
  idWallet: number;

  @OneToMany(() => Transaction_, (transaction) => transaction.wallet)
  transactions: Transaction_[];

  @OneToOne(() => Driver, (driver) => driver.wallet)
  @JoinColumn({ name: 'id_driver' })
  driver: Driver;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  balance: number;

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
}
