import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarService } from './services/car.service';
import { CarRepository } from './repositories/car.repository';
import { CarTypeRepository } from './repositories/car-type.repository';
import { GeopositionRepository } from './repositories/geoposition.repository';
import { DriverModule } from '../driver/driver.module';

import { Car } from './entities/car.entity';
import { CarType } from './entities/car-type.entity';
import { Geoposition } from './entities/geoposition.entity';
import { CarController } from './controllers/car.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Car, CarType, Geoposition]),
    DriverModule,
  ],
  controllers: [CarController],
  providers: [
    CarService,
    CarRepository,
    CarTypeRepository,
    GeopositionRepository,
  ],
  exports: [CarService],
})
export class CarModule {}
