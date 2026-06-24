import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Car } from './car.entity';

@Entity()
export class Geoposition {
  @PrimaryGeneratedColumn({ name: 'id_geoposition' })
  idGeoposition: number;

  @ManyToOne(() => Car)
  @JoinColumn({ name: 'id_car' })
  @Index()
  car: Car;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 8,
    name: 'latitude',
  })
  latitude: number;

  @Column({
    type: 'decimal',
    precision: 11,
    scale: 8,
    name: 'longitude',
  })
  longitude: number;

  @CreateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
