import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Car } from '../entities/car.entity';
import { ICreateCarDbInput } from '../interfaces/car-module.interfaces';

@Injectable()
export class CarRepository extends Repository<Car> {
  constructor(private dataSource: DataSource) {
    super(Car, dataSource.createEntityManager());
  }

  async createCar(input: ICreateCarDbInput): Promise<Car> {
    const car = this.create({
      color: input.color,
      licensePlate: input.licensePlate,
      carStatus: input.carStatus,
      driver: { idDriver: input.idDriver },
      carType: { idCarType: input.idCarType },
    });
    return await this.save(car);
  }

  async findLatestByDriverId(driverId: number): Promise<Car | null> {
    return await this.findOne({
      where: { driver: { idDriver: driverId } },
      relations: ['carType'],
      order: { idCar: 'DESC' },
    });
  }
}
