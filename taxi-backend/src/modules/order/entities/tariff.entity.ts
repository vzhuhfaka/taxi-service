import { IsNotEmpty, IsNumber } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Tariff {
  @PrimaryGeneratedColumn({ name: 'id_tariff' })
  idTariff: number;

  @Column({
    type: 'varchar',
    name: 'name',
    unique: true,
  })
  @IsNotEmpty()
  name: string;

  @Column({
    type: 'decimal',
    precision: 6,
    scale: 4,
    name: 'fine_coef',
  })
  @IsNumber()
  @IsNotEmpty()
  fineCoef: number;

  @Column({
    type: 'decimal',
    precision: 6,
    scale: 4,
    name: 'price_coef',
  })
  @IsNumber()
  @IsNotEmpty()
  priceCoef: number;

  @Column({
    type: 'varchar',
    name: 'car_class',
  })
  @IsNotEmpty()
  carClass: string;

  @Column({
    type: 'decimal',
    precision: 8,
    scale: 3,
    name: 'price_per_km',
  })
  pricePerKm: number;
}
