import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Geoposition } from '../entities/geoposition.entity';
import { IUpdateGeopositionDbInput } from '../interfaces/car-module.interfaces';

@Injectable()
export class GeopositionRepository extends Repository<Geoposition> {
  constructor(private dataSource: DataSource) {
    super(Geoposition, dataSource.createEntityManager());
  }

  async updatePosition(input: IUpdateGeopositionDbInput): Promise<Geoposition> {
    const geoposition = this.create({
      car: { idCar: input.idCar },
      latitude: input.latitude,
      longitude: input.longitude,
    });
    return await this.save(geoposition);
  }

  async findLatestByCarId(carId: number): Promise<Geoposition | null> {
    return await this.findOne({
      where: { car: { idCar: carId } },
      order: { idGeoposition: 'DESC' },
    });
  }
}
