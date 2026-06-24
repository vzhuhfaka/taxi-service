import { Module } from '@nestjs/common';
import { OrderController } from './controllers/order.controller';
import { OrderService } from './services/order.service';
import { OrderRepository } from './repositories/order.repository';
import { TariffRepository } from './repositories/tariff.repository';
import { UtilsModule } from '../utils/utils.module';
import { TariffController } from './controllers/tariff.controller';
import { TariffService } from './services/tariff.service';
import { ClientModule } from '../client/client.module';
import { DriverModule } from '../driver/driver.module';
import { NotificationModule } from '../notification/notification.module';
import { CarModule } from '../car/car.module';

@Module({
  imports: [
    UtilsModule,
    ClientModule,
    DriverModule,
    NotificationModule,
    CarModule,
  ],
  controllers: [OrderController, TariffController],
  providers: [OrderService, OrderRepository, TariffService, TariffRepository],
  exports: [OrderService],
})
export class OrderModule {}
