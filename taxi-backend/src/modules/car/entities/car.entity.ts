import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CarType } from './car-type.entity';
import { Driver } from 'src/modules/driver/entities/driver.entity';

@Entity()
export class Car {
  @PrimaryGeneratedColumn({ name: 'id_car' })
  idCar: number;

  @ManyToOne(() => Driver, (driver) => driver.cars)
  @JoinColumn({ name: 'id_driver' })
  driver: Driver;

  @ManyToOne(() => CarType)
  @JoinColumn({ name: 'id_car_type' })
  carType: CarType;

  @Column({
    type: 'varchar',
  })
  color: string;

  @Column({
    type: 'varchar',
    name: 'license_plate',
  })
  licensePlate: string;

  @Column({
    type: 'varchar',
    name: 'car_status',
  })
  carStatus: string;
}
