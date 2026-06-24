import {
  Injectable,
  NotFoundException,
  ConflictException,
  Inject,
} from '@nestjs/common';
import { CarRepository } from '../repositories/car.repository';
import { CarTypeRepository } from '../repositories/car-type.repository';
import { GeopositionRepository } from '../repositories/geoposition.repository';
import { DriverRepository } from 'src/modules/driver/repositories/driver.repository'; // Импортируем репозиторий водителя
import { CreateCarDto } from '../dto/create-car.dto';
import { UpdateGeopositionDto } from '../dto/update-geoposition.dto';
import { UpdateCarStatusDto } from '../dto/update-car-status.dto';
import { Car } from '../entities/car.entity';
import { Geoposition } from '../entities/geoposition.entity';
import { Driver } from 'src/modules/driver/entities/driver.entity';
import { CarType } from '../entities/car-type.entity';

@Injectable()
export class CarService {
  constructor(
    @Inject(CarRepository)
    private readonly carRepository: CarRepository,

    @Inject(CarTypeRepository)
    private readonly carTypeRepository: CarTypeRepository,

    @Inject(GeopositionRepository)
    private readonly geopositionRepository: GeopositionRepository,

    private readonly driverRepository: DriverRepository,
  ) {}

  private async getDriverOrThrow(userId: number): Promise<Driver> {
    const driver = await this.driverRepository.findByUserId(userId);
    if (!driver)
      throw new NotFoundException(
        `Профиль водителя для пользователя с ID ${userId} не найден. Сначала зарегистрируйтесь как водитель.`,
      );

    return driver;
  }

  async create(dto: CreateCarDto, userId: number): Promise<Car> {
    const driver = await this.getDriverOrThrow(userId);

    // Проверяем уникальность госномера
    const existingCar = await this.carRepository.findOne({
      where: { licensePlate: dto.licensePlate },
    });
    if (existingCar)
      throw new ConflictException(
        `Автомобиль с госномером ${dto.licensePlate} уже зарегистрирован`,
      );

    // Ищем существующий тип машины или создаем новый
    let carType = await this.carTypeRepository.findByDetails(
      dto.mark,
      dto.model,
      dto.yearRelease,
    );
    if (!carType) {
      carType = await this.carTypeRepository.save(
        this.carTypeRepository.create({
          mark: dto.mark,
          model: dto.model,
          yearRelease: dto.yearRelease,
        }),
      );
    }

    return await this.carRepository.createCar({
      color: dto.color,
      licensePlate: dto.licensePlate,
      carStatus: 'none',
      idDriver: driver.idDriver,
      idCarType: carType.idCarType,
    });
  }

  async updateStatus(dto: UpdateCarStatusDto): Promise<Car | null> {
    const { status, driverId } = dto;

    const car = await this.carRepository.findLatestByDriverId(driverId);
    if (!car) {
      throw new NotFoundException(
        'У данного водителя не найден зарегистрированный автомобиль',
      );
    }

    // Обновляем статус машины (searching, assigned, arrived, in_trip, none)
    await this.carRepository.update(
      { idCar: car.idCar },
      { carStatus: status },
    );

    return await this.carRepository.findOne({
      where: { idCar: car.idCar },
      relations: ['carType'],
    });
  }

  async updateGeoposition(
    dto: UpdateGeopositionDto,
    userId: number,
  ): Promise<Geoposition> {
    const driver = await this.getDriverOrThrow(userId);
    const car = await this.carRepository.findLatestByDriverId(driver.idDriver);
    if (!car) {
      throw new NotFoundException(
        'Не найден активный автомобиль для записи геопозиции',
      );
    }

    return await this.geopositionRepository.updatePosition({
      idCar: car.idCar,
      latitude: dto.latitude,
      longitude: dto.longitude,
    });
  }

  async getMyCar(userId: number): Promise<Car | null> {
    console.log(userId);
    const driver = await this.getDriverOrThrow(userId);
    return await this.carRepository.findLatestByDriverId(driver.idDriver);
  }

  async getMyCarType(idCarType: number): Promise<CarType | null> {
    return await this.carTypeRepository.findOne({
      where: { idCarType: idCarType },
    });
  }
}
