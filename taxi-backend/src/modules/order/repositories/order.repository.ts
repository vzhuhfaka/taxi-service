import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { ICreateOrderDbInput } from '../interfaces/order-create.interface';

@Injectable()
export class OrderRepository extends Repository<Order> {
  constructor(private dataSource: DataSource) {
    super(Order, dataSource.createEntityManager());
  }

  async findOrderWithClientAndDriver(idOrder: number): Promise<Order | null> {
    return await this.findOne({
      where: { idOrder },
      relations: ['client', 'driver', 'tariff'],
    });
  }

  async updateOrderStatus(
    orderId: number,
    status: string,
  ): Promise<Order | null> {
    await this.update({ idOrder: orderId }, { status: status });
    return await this.findOne({ where: { idOrder: orderId } });
  }

  async updateCarStatus(
    orderId: number,
    status: string,
  ): Promise<Order | null> {
    await this.update({ idOrder: orderId }, { carStatus: status });
    return await this.findOne({ where: { idOrder: orderId } });
  }

  async findAllByClientId(clientId: number): Promise<Order[]> {
    return this.find({
      where: {
        client: { idClient: clientId },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async createOrder(input: ICreateOrderDbInput): Promise<Order> {
    const newOrder = this.create({
      client: { idClient: input.idClient } as any,
      tariff: { idTariff: input.idTariff } as any,
      driver: { idDriver: input.idDriver } as any,
      createdBy: input.createdBy,
      distance: input.distance,
      basePrice: input.basePrice,
      finalPrice: input.finalPrice,
      waitingFine: input.waitingFine || 0,
      departurePoint: input.departurePoint,
      destinationPoint: input.destinationPoint,
      status: input.status || 'created',
      carStatus: input.carStatus || 'searching',
    });

    return await this.save(newOrder);
  }
}
