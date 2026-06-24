import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderRepository } from '../repositories/order.repository';
import { CreateOrderDto } from '../dto/create-order.dto';
import { TariffRepository } from '../repositories/tariff.repository';
import { GeopositionService } from 'src/modules/utils/geoposition.service';
import { Order } from '../entities/order.entity';
import { ClientService } from 'src/modules/client/services/client.service';
import { UpdateOrderStatusDto } from '../dto/update-order-status.dto';
import { RedisCacheService } from 'src/modules/utils/redis-cache.service';
import { NotificationService } from 'src/modules/notification/services/notification.service';
import { CarService } from 'src/modules/car/services/car.service';
import { DriverService } from 'src/modules/driver/services/driver.service';
import { Car } from 'src/modules/car/entities/car.entity';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly tariffRepository: TariffRepository,
    private readonly geoService: GeopositionService,
    private readonly clientService: ClientService,
    private readonly driverService: DriverService,
    private readonly redisCacheService: RedisCacheService,
    private readonly notificationService: NotificationService,
    private readonly carService: CarService,
  ) {}

  async handleDriverAction(
    idOrder: number,
    dto: UpdateOrderStatusDto,
    userId: number,
  ): Promise<Order> {
    const driver = await this.driverService.findByUserId(userId);
    if (!driver)
      throw new ForbiddenException(
        'Только зарегистрированные водители могут управлять статусом заказа',
      );

    // Ищем заказ
    const order =
      await this.orderRepository.findOrderWithClientAndDriver(idOrder);
    if (!order) {
      throw new NotFoundException(`Заказ с ID ${idOrder} не найден`);
    }

    const { action } = dto;

    // Обработка действий водителя
    switch (action) {
      case 'accepted':
        return await this.acceptOrder(order, driver.idDriver);

      case 'rejected':
        return await this.rejectOrder(order, driver.idDriver);

      case 'arrived':
        return await this.driverArrived(order, driver.idDriver);

      case 'in_trip':
        return await this.startTrip(order, driver.idDriver);

      case 'completed':
        return await this.completeOrder(order, driver.idDriver);

      default:
        throw new BadRequestException(
          'Указано неверное действие для жизненного цикла заказа',
        );
    }
  }

  private async acceptOrder(order: Order, idDriver: number): Promise<Order> {
    // Проверяем, не занят ли водитель другим активным заказом
    const activeOrder = await this.orderRepository.findOne({
      where: {
        driver: { idDriver },
        status: 'active',
      },
    });

    if (activeOrder && activeOrder.idOrder !== order.idOrder) {
      throw new BadRequestException('Водитель уже выполняет другой заказ');
    }

    if (order.status !== 'created') {
      throw new BadRequestException(
        'Можно принять только заказ в статусе "created"',
      );
    }

    order.driver = { idDriver } as any;
    order.status = 'active';
    order.carStatus = 'assigned';

    await this.orderRepository.manager.update(
      'Car',
      { driver: { idDriver } },
      { carStatus: 'assigned' },
    );

    // Уведомляем, что заказ принят (можно уведомить клиента)
    console.log(`✅ Водитель #${idDriver} принял заказ #${order.idOrder}`);

    return await this.orderRepository.save(order);
  }

  // Отклонить заказ (если рейтинг клиента < 3.0)
  private async rejectOrder(order: Order, idDriver: number): Promise<Order> {
    this.validateOrderOwnership(order, idDriver);

    if (order.carStatus !== 'searching') {
      throw new BadRequestException(
        'Отклонить заказ можно только на этапе назначения (до прибытия на место)',
      );
    }

    const clientRating = Number(order.client?.rating ?? 5);
    if (clientRating >= 6) {
      throw new BadRequestException(
        `Вы не можете отклонить этот заказ. Рейтинг клиента (${clientRating}) равен или выше 3.0`,
      );
    }

    // Сохраняем водителя в игнор-лист Redis
    await this.redisCacheService.addIgnoredDriver(order.idOrder, idDriver);

    // Освобождаем машину водителя
    await this.orderRepository.manager.update(
      'Car',
      { driver: { idDriver } },
      { carStatus: 'none' },
    );

    // Сбрасываем связь с водителем и возвращаем заказ в статус поиска
    order.driver = null;
    order.status = 'created';
    order.carStatus = 'searching';
    await this.orderRepository.save(order);

    await this.notificationService.notifyDriverOrderAssigned(
      idDriver,
      order.idOrder,
    );

    // Запускаем поиск следующего водителя
    return await this.assignNextDriver(order);
  }

  // Централизованный метод поиска и назначения водителя
  private async assignNextDriver(order: Order): Promise<Order> {
    // Получаем координаты из адресов заказа
    const lat = Number(order.departurePoint);
    const lon = Number(order.destinationPoint);

    // Получаем список игнорируемых водителей из Redis
    const ignoredDrivers = await this.redisCacheService.getIgnoredDrivers(
      order.idOrder,
    );

    // Ищем следующего водителя
    const nextDriver = await this.driverService.findNearestAvailableDriver(
      lat,
      lon,
      ignoredDrivers,
    );

    if (!nextDriver) {
      await this.notificationService.notifyNoDriversAvailable(order.idOrder);
      return order;
    }

    // Назначаем нового водителя
    order.driver = { idDriver: nextDriver.idDriver } as any;
    order.status = 'created';
    order.carStatus = 'searching';

    // Обновляем статус машины и заказа в транзакции
    await this.orderRepository.manager.transaction(async (manager) => {
      await manager.update(
        'Car',
        { driver: { idDriver: nextDriver.idDriver } },
        { carStatus: 'assigned' },
      );
      await manager.save(order);
    });

    await this.notificationService.notifyDriverAboutOrder(nextDriver, order);

    return order;
  }

  // Водитель приехал на место подачи машины
  private async driverArrived(order: Order, idDriver: number): Promise<Order> {
    this.validateOrderOwnership(order, idDriver);

    if (order.status !== 'active' || order.carStatus !== 'assigned') {
      throw new BadRequestException(
        'Перейти в статус "arrived" можно только после принятия заказа',
      );
    }

    order.carStatus = 'arrived';
    order.arrivedAt = new Date(); // Засекаем время начала ожидания пассажира

    await this.orderRepository.manager.update(
      'Car',
      { driver: { idDriver } },
      { carStatus: 'arrived' },
    );

    // Уведомляем, что водитель прибыл (можно уведомить клиента)
    console.log(
      `✅ Водитель #${idDriver} по заказу #${order.idOrder} прибыл на место и ожидает`,
    );

    return await this.orderRepository.save(order);
  }

  // Клиент сел, поехали (Расчет штрафа за ожидание более 3-х минут)
  private async startTrip(order: Order, idDriver: number): Promise<Order> {
    this.validateOrderOwnership(order, idDriver);

    if (order.carStatus !== 'arrived') {
      throw new BadRequestException(
        'Невозможно начать поездку, если машина еще не в статусе arrived',
      );
    }

    const FINE_PER_MINUTE = 10;
    const FREE_WAITING_MINUTES = 3;
    const now = new Date();
    order.startedAt = now;

    const arrivedTime = new Date(order.arrivedAt).getTime();
    const diffInMs = now.getTime() - arrivedTime;
    const totalWaitingMinutes = Math.floor(diffInMs / 1000 / 60);

    let fine = 0;
    if (totalWaitingMinutes > FREE_WAITING_MINUTES) {
      const extraMinutes = totalWaitingMinutes - FREE_WAITING_MINUTES;
      fine = extraMinutes * FINE_PER_MINUTE;
    }

    order.carStatus = 'in_trip';
    order.waitingFine = Number(fine.toFixed(2));
    order.finalPrice = Number(order.basePrice) + fine;

    await this.orderRepository.manager.update(
      'Car',
      { driver: { idDriver } },
      { carStatus: 'in_trip' },
    );

    return await this.orderRepository.save(order);
  }

  // Завершение заказа
  private async completeOrder(order: Order, idDriver: number): Promise<Order> {
    this.validateOrderOwnership(order, idDriver);

    if (order.carStatus !== 'in_trip') {
      throw new BadRequestException(
        'Завершить заказ можно только из статуса "in_trip"',
      );
    }

    order.status = 'completed';
    order.carStatus = 'none';
    order.completedAt = new Date();

    // Освобождаем машину водителя для новых заказов
    await this.orderRepository.manager.update(
      'Car',
      { driver: { idDriver } },
      { carStatus: 'none' },
    );

    return await this.orderRepository.save(order);
  }

  // Проверка на то, что заказ выполняет именно тот водитель, который его принял
  private validateOrderOwnership(order: Order, idDriver: number) {
    if (!order.driver || order.driver.idDriver !== idDriver) {
      throw new ForbiddenException(
        'Вы не являетесь водителем назначенным на этот заказ',
      );
    }
  }

  async findAllByUserId(userId: number): Promise<Order[]> {
    const client = await this.clientService.findByUserId(userId);
    if (!client)
      throw new NotFoundException(
        `Клиент для пользователя с ID ${userId} не найден`,
      );

    return await this.orderRepository.findAllByClientId(client.idClient);
  }

  async getOrders(user: { sub: number; email: string }) {
    const client = await this.clientService.findByUserId(user.sub);
    if (!client) throw new NotFoundException('Клиент не найден');
    return await this.orderRepository.find({
      where: { client: { idClient: client.idClient } },
      relations: ['tariff'],
      order: { createdAt: 'DESC' },
    });
  }

  async createOrder(
    createOrderDto: CreateOrderDto,
    user: { sub: number; email: string },
  ) {
    const { createdBy, idTariff, departurePoint, destinationPoint } =
      createOrderDto;

    const client = await this.clientService.findByUserId(user.sub);
    if (!client)
      throw new NotFoundException(
        `Клиент для пользователя с ID ${user.sub} не найден`,
      );

    const tariff = await this.tariffRepository.findOne({ where: { idTariff } });
    if (!tariff)
      throw new NotFoundException(`Тариф с ID ${idTariff} не найден`);

    let distance: number;
    try {
      distance = await this.geoService.calcDistance(
        destinationPoint,
        departurePoint,
      );
    } catch (error) {
      throw new BadRequestException(
        'Не удалось рассчитать расстояние. Проверьте адреса.',
      );
    }

    // Ищем свободного водителя
    const nearestDriver = await this.driverService.findNearestAvailableDriver(
      Number(departurePoint),
      Number(destinationPoint),
      [], // пустой список игнорируемых
    );

    if (!nearestDriver) {
      throw new NotFoundException('Ближайший водитель не найден');
    }

    // Получаем машину привязанную к водителю
    const driverCar = await this.carService.getMyCar(
      (nearestDriver as any).idUser,
    );

    if (!driverCar) {
      throw new NotFoundException('У водителя нет привязанных машин');
    }

    const driverCarType = await this.carService.getMyCarType(
      driverCar.carType.idCarType,
    );

    if (!driverCarType) {
      throw new NotFoundException('Такого типа машины нет');
    }

    if (!nearestDriver)
      throw new NotFoundException(
        'К сожалению, сейчас нет свободных водителей поблизости. Попробуйте позже.',
      );

    const pricePerKm = Number(tariff.pricePerKm);
    const calculatedPrice = distance * pricePerKm;

    // Создаём заказ в транзакции
    const order = await this.orderRepository.manager.transaction(
      async (manager) => {
        // Создаём заказ
        const newOrder = manager.create(Order, {
          client: { idClient: client.idClient },
          tariff: { idTariff: idTariff },
          driver: { idDriver: nearestDriver.idDriver },
          createdBy: createdBy,
          distance: distance,
          basePrice: calculatedPrice,
          finalPrice: calculatedPrice,
          waitingFine: 0,
          departurePoint: departurePoint,
          destinationPoint: destinationPoint,
          status: 'created',
          carStatus: 'searching',
        });

        await manager.save(newOrder);

        await manager.update(
          'Car',
          { driver: nearestDriver.idDriver },
          { carStatus: 'assigned' },
        );
        return newOrder;
      },
    );

    // Уведомляем водителя о новом заказе
    await this.notificationService.notifyDriverAboutOrder(nearestDriver, order);

    // Уведомляем клиента, что водитель найден
    await this.notificationService.notifyClientDriverFound(
      order,
      nearestDriver,
      driverCar,
      driverCarType,
    );

    return order;
  }

  async cancelOrder(orderId: number, userId: number): Promise<Order | null> {
    const client = await this.clientService.findByUserId(userId);
    if (!client) throw new NotFoundException(`Профиль клиента не найден`);

    const order = await this.orderRepository.findOne({
      where: { idOrder: orderId },
      relations: ['client', 'driver'],
    });

    if (!order) throw new NotFoundException(`Заказ с ID ${orderId} не найден`);

    if (order.client.idClient !== client.idClient)
      throw new ForbiddenException('Вы не можете отменить чужой заказ');

    if (order.status === 'in_trip' || order.status === 'completed') {
      throw new BadRequestException(
        `Нельзя отменить заказ. Поездка уже началась или завершена (Текущий статус: ${order.status})`,
      );
    }

    if (order.status === 'cancelled') {
      throw new BadRequestException('Этот заказ уже был отменен ранее');
    }

    const updatedOrder = await this.orderRepository.manager.transaction(
      async (manager) => {
        // Обновляем и сохраняем заказ через manager
        const savedOrder = await manager.save(Order, {
          idOrder: orderId,
          status: 'cancelled',
          carStatus: 'none',
        });

        // Если у заказа был назначен водитель, освобождаем его машину
        if (order.driver?.idDriver) {
          await manager.update(
            Car,
            { driver: { idDriver: order.driver.idDriver } },
            { carStatus: 'none' },
          );
        }

        return savedOrder;
      },
    );

    if (order.driver?.idDriver) {
      // Отправляем уведомление водителю
      await this.notificationService.notifyDriverOrderCancelled(
        order.driver.idDriver,
        orderId,
      );
    }

    // Возвращаем свежий обновленный заказ, который мы сохранили внутри транзакции
    return updatedOrder;
  }

  async getOrder(idOrder: number) {
    return await this.orderRepository.findOne({
      where: { idOrder },
      relations: ['client', 'driver']
    })
  }
}
