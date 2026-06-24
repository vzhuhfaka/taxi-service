import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { DriverRepository } from '../repositories/driver.repository';
import { CreateDriverDto } from '../dto/create-driver.dto';
import { UpdateDriverStatusDto } from '../dto/update-driver-status.dto';
import { Driver } from '../entities/driver.entity';

@Injectable()
export class DriverService {
  constructor(private readonly driverRepository: DriverRepository) {}

  async create(
    dto: CreateDriverDto,
    user: { sub: number; email: string },
  ): Promise<Driver> {
    const { drivingExp, driverStatus } = dto;

    const existingDriver = await this.driverRepository.findOne({
      where: { user: { idUser: user.sub } as any },
    });

    if (existingDriver)
      throw new ConflictException(
        `Профиль водителя для пользователя с ID ${user.sub} уже существует`,
      );

    return await this.driverRepository.createDriver({
      drivingExp,
      driverStatus,
      idUser: user.sub,
    });
  }

  async findByUserId(id: number): Promise<Driver | null> {
    return await this.driverRepository.findByUserId(id);
  }

  async updateStatus(
    dto: UpdateDriverStatusDto,
    userId: number,
  ): Promise<Driver | null> {
    const { newStatus } = dto;

    const driver = await this.driverRepository.findByUserId(userId);
    if (!driver)
      throw new NotFoundException(
        `Профиль водителя для пользователя с ID ${userId} не найден`,
      );

    return await this.driverRepository.updateStatus(driver.idDriver, newStatus);
  }

  async findNearestAvailableDriver(
    lat: number,
    lon: number,
    ignoredDrivers: number[] = [],
  ): Promise<Driver | null> {
    return this.driverRepository.findNearestAvailableDriver(
      lat,
      lon,
      ignoredDrivers,
    );
  }

  async updateRating(idDriver: number, avgRating: number): Promise<void> {
    await this.driverRepository.update({ idDriver }, { rating: avgRating });
  }
}
