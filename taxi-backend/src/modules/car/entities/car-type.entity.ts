import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class CarType {
  @PrimaryGeneratedColumn({ name: 'id_car_type' })
  idCarType: number;

  @Column({
    type: 'varchar',
  })
  mark: string;

  @Column({
    type: 'varchar',
  })
  model: string;

  @Column({
    type: 'int',
    name: 'year_release',
  })
  yearRelease: number;
}
