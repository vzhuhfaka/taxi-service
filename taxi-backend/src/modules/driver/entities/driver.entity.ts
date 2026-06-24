import { Car } from 'src/modules/car/entities/car.entity';
import { User } from 'src/modules/user/entities/user.entity';
import { Wallet } from 'src/modules/wallet/entities/wallet.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Driver {
  @PrimaryGeneratedColumn({
    name: 'id_driver',
  })
  idDriver: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  user: User;

  @OneToMany(() => Car, (car) => car.driver)
  cars: Car[];

  @OneToOne(() => Wallet, (wallet) => wallet.driver)
  wallet: Wallet;

  @Column({
    type: 'int',
    default: 5,
  })
  rating: number;

  @Column({
    type: 'varchar',
    name: 'driving_exp',
  })
  drivingExp: string;

  @Column({
    type: 'varchar',
    name: 'driver_status',
  })
  driverStatus: string;
}
