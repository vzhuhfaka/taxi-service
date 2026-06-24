import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Driver } from '../entities/driver.entity';
import { ICreateDriverDbInput } from '../dto/update-driver-status.dto';

@Injectable()
export class DriverRepository extends Repository<Driver> {
  constructor(private dataSource: DataSource) {
    super(Driver, dataSource.createEntityManager());
  }

  async findNearestAvailableDriver(
    lat: number,
    lon: number,
    ignoredDrivers: number[] = [],
  ): Promise<Driver | null> {
    // Формируем условие для игнорируемых водителей
    let ignoredCondition = '';
    const params: any[] = [lat, lon];

    if (ignoredDrivers.length > 0) {
      const placeholders = ignoredDrivers
        .map((_, i) => `$${params.length + i + 1}`)
        .join(',');
      ignoredCondition = `AND d.id_driver NOT IN (${placeholders})`;
      params.push(...ignoredDrivers);
    }

    const query = `
      SELECT d.id_driver AS "idDriver", d.rating AS "rating", d.driving_exp AS "drivingExp", d.driver_status AS "driverStatus", d.id_user AS "idUser"
      FROM "driver" d
      INNER JOIN "car" c ON c."id_driver" = d."id_driver"
      INNER JOIN "geoposition" g ON g."id_car" = c."id_car"
      WHERE c."car_status" = 'none' 
        AND d."driver_status" = 'active'
        ${ignoredCondition}
      ORDER BY 
        (g."latitude" - $1) * (g."latitude" - $1) + 
        (g."longitude" - $2) * (g."longitude" - $2) ASC
      LIMIT 1;
    `;

    try {
      const rawData = await this.query(query, params);

      if (!rawData || rawData.length === 0) {
        return null;
      }

      const result = rawData[0];

      return this.manager.create(Driver, result);
    } catch (error) {
      console.error('Error finding nearest driver:', error);
      return null;
    }
  }

  async createDriver(input: ICreateDriverDbInput): Promise<Driver> {
    const driver = this.create({
      drivingExp: input.drivingExp,
      driverStatus: input.driverStatus,
      user: { idUser: input.idUser },
    });
    return await this.save(driver);
  }

  async findByUserId(userId: number): Promise<Driver | null> {
    return await this.findOne({
      where: {
        user: { idUser: userId },
      },
      relations: ['cars', 'user'],
    });
  }

  async updateStatus(
    driverId: number,
    newStatus: string,
  ): Promise<Driver | null> {
    await this.update({ idDriver: driverId }, { driverStatus: newStatus });
    return await this.findOne({ where: { idDriver: driverId } });
  }
}
