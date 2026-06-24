import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ClientService } from 'src/modules/client/services/client.service';
import { CreateReviewDto } from '../dto/create-review.dto';
import { OrderService } from 'src/modules/order/services/order.service';
import { DriverReviewRepository } from '../repositories/driver-review.repository';
import { DriverService } from 'src/modules/driver/services/driver.service';

@Injectable()
export class DriverReviewService {
  constructor(
    private readonly driverReviewRepository: DriverReviewRepository,
    private readonly clientService: ClientService,
    private readonly orderService: OrderService,
    private readonly driverService: DriverService,
  ) {}

  async createReview(dto: CreateReviewDto, userId: number) {
    const driver = await this.driverService.findByUserId(userId)
    if (!driver){
        throw new NotFoundException(`Водитель с id_user ${userId} не найден`)
    }

    const order = await this.orderService.getOrder(dto.idOrder);
    if (!order) {
      throw new NotFoundException(`Заказ с ID ${dto.idOrder} не найден`);
    }

    console.log(order)

    if (order.driver?.idDriver !== driver.idDriver) {
        throw new ConflictException('Вы не являетесь водителем для этого заказа')
    }

    const reviewInstance = this.driverReviewRepository.create({
      rating: dto.rating,
      comment: dto.comment,
      order: { idOrder: dto.idOrder }
    });
    const savedReview = await this.driverReviewRepository.save(reviewInstance);

    if (order.client) {
    const avgRating = await this.driverReviewRepository.calcAvgRating(order.client.idClient);
    const roundedRating = Number(avgRating.toFixed(1)); 
    await this.clientService.updateRating(order.client.idClient, roundedRating);
    }

    return savedReview;
  }
}