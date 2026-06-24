import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ClientReviewRepository } from '../repositories/client-review.repository';
import { ClientService } from 'src/modules/client/services/client.service';
import { CreateReviewDto } from '../dto/create-review.dto';
import { OrderService } from 'src/modules/order/services/order.service';
import { DriverService } from 'src/modules/driver/services/driver.service';

@Injectable()
export class ClientReviewService {
  constructor(
    private readonly clientReviewRepository: ClientReviewRepository,
    private readonly clientService: ClientService,
    private readonly orderService: OrderService,
    private readonly driverService: DriverService,
  ) {}

  async createReview(dto: CreateReviewDto, userId: number) {
    const client = await this.clientService.findByUserId(userId)
    if (!client) {
      throw new NotFoundException(`Клиент с id_user ${userId} не найден`)
    }

    const order = await this.orderService.getOrder(dto.idOrder);
    if (!order) {
      throw new NotFoundException(`Заказ с ID ${dto.idOrder} не найден`);
    }

    if (order.client?.idClient !== client.idClient) {
            throw new ConflictException('Вы не являетесь клиентом для этого заказа')
    }

    const reviewInstance = this.clientReviewRepository.create({
      rating: dto.rating,
      comment: dto.comment,
      order: { idOrder: dto.idOrder }
    });
    const savedReview = await this.clientReviewRepository.save(reviewInstance);

    if (order.driver) {
      const avgRating = await this.clientReviewRepository.calcAvgRating(order.driver.idDriver);

      const roundedRating = Number(avgRating.toFixed(1)); 
      await this.driverService.updateRating(order.driver.idDriver, roundedRating);
    }

    return savedReview;
  }
}