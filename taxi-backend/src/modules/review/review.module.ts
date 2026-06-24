import { Module } from '@nestjs/common';
import { ClientReviewService } from './services/client-review.service';
import { ReviewController } from './controllers/review.controller';
import { ClientReviewRepository } from './repositories/client-review.repository';
import { ClientModule } from '../client/client.module';
import { OrderModule } from '../order/order.module';
import { DriverReviewRepository } from './repositories/driver-review.repository';
import { DriverReviewService } from './services/driver-review.service';
import { DriverModule } from '../driver/driver.module';

@Module({
  imports: [ClientModule, OrderModule, DriverModule],
  controllers: [ReviewController],
  providers: [ClientReviewService, ClientReviewRepository, DriverReviewRepository, DriverReviewService],
})
export class ReviewModule {}
