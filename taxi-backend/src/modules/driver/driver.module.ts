import { Module } from '@nestjs/common';
import { DriverController } from './controllers/driver.controller';
import { DriverService } from './services/driver.service';
import { DriverRepository } from './repositories/driver.repository';

@Module({
  imports: [],
  controllers: [DriverController],
  providers: [DriverService, DriverRepository],
  exports: [DriverService, DriverRepository],
})
export class DriverModule {}
