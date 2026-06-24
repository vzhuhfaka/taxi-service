import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { CarType } from '../entities/car-type.entity';

@Injectable()
export class CarTypeRepository extends Repository<CarType> {
  constructor(private dataSource: DataSource) {
    super(CarType, dataSource.createEntityManager());
  }

  async findByDetails(
    mark: string,
    model: string,
    yearRelease: number,
  ): Promise<CarType | null> {
    return await this.findOne({
      where: { mark, model, yearRelease },
    });
  }
}
