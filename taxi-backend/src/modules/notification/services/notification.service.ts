// src/modules/notification/notification.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { CarType } from 'src/modules/car/entities/car-type.entity';
import { Car } from 'src/modules/car/entities/car.entity';
import { Driver } from 'src/modules/driver/entities/driver.entity';
import { Order } from 'src/modules/order/entities/order.entity';

export interface OrderNotificationData {
  orderId: number;
  driverId: number;
  driverName: string;
  clientName: string;
  clientRating: number;
  departurePoint: string;
  destinationPoint: string;
  distance: number;
  basePrice: number;
  estimatedTime: number; // примерное время подачи в минутах
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  /**
   * Уведомить водителя о новом заказе
   */
  async notifyDriverAboutOrder(driver: Driver, order: Order): Promise<void> {
    const notificationData: OrderNotificationData = {
      orderId: order.idOrder,
      driverId: driver.idDriver,
      driverName: `Водитель #${driver.idDriver}`,
      clientName: `Клиент #${order.client?.idClient}`,
      clientRating: order.client?.rating || 5,
      departurePoint: order.departurePoint,
      destinationPoint: order.destinationPoint,
      distance: Number(order.distance),
      basePrice: Number(order.basePrice),
      estimatedTime: this.calculateEstimatedTime(order.distance),
    };

    // Для разработки выводим в консоль
    this.logger.log(`
📱 НОВЫЙ ЗАКАЗ ДЛЯ ВОДИТЕЛЯ #${driver.idDriver}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚗 Водитель: ${notificationData.driverName}
📋 Заказ #${notificationData.orderId}
👤 Клиент: ${notificationData.clientName} (Рейтинг: ${notificationData.clientRating}⭐)
📍  Откуда: ${notificationData.departurePoint}
📍  Куда: ${notificationData.destinationPoint}
📏 Расстояние: ${notificationData.distance} км
💰 Стоимость: ${notificationData.basePrice} ₽
⏱️ Время подачи: ~${notificationData.estimatedTime} мин
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📌 Действия: принять / отклонить
    `);

    // Здесь позже добавим реальную отправку через WebSocket
    // await this.websocketGateway.sendOrderToDriver(driver.idDriver, notificationData);
  }

  /**
   * Уведомить водителя об отклонении заказа другим водителем
   */
  async notifyDriverOrderAssigned(
    driverId: number,
    orderId: number,
  ): Promise<void> {
    this.logger.log(
      `✅ Заказ #${orderId} назначен другому водителю. Водитель #${driverId} освобождён.`,
    );
    // Для WebSocket: await this.websocketGateway.sendOrderStatus(driverId, orderId, 'assigned_to_other');
  }

  /**
   * Уведомить водителя о том, что заказ ему назначен (он должен принять)
   */
  async notifyDriverOrderPending(driver: Driver, order: Order): Promise<void> {
    this.logger.log(
      `⏳ Заказ #${order.idOrder} ожидает подтверждения от водителя #${driver.idDriver}`,
    );
    // Для WebSocket: await this.websocketGateway.sendOrderToDriver(driver.idDriver, { orderId: order.idOrder, status: 'pending' });
  }

  /**
   * Уведомить клиента о том, что водитель найден
   */
  async notifyClientDriverFound(
    order: Order,
    driver: Driver,
    car: Car,
    carType: CarType,
  ): Promise<void> {
    const message = `
🚖 ВОДИТЕЛЬ НАЙДЕН ДЛЯ ЗАКАЗА #${order.idOrder}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Водитель: ${`Водитель #${driver.idDriver}`}
🚗 Автомобиль: ${carType.mark} ${carType.model}, год выпуска: ${carType.yearRelease} 
🔢 Номер: ${car.licensePlate}
⭐ Рейтинг: ${driver.rating}⭐
⏱️ Время подачи: ~${this.calculateEstimatedTime(order.distance)} мин
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
    this.logger.log(message);
    // Для WebSocket: await this.websocketGateway.sendToClient(order.client.idClient, 'driver_found', { order, driver });
  }

  /**
   * Уведомить об отмене заказа клиентом
   */
  async notifyDriverOrderCancelled(
    driverId: number,
    orderId: number,
  ): Promise<void> {
    this.logger.log(
      `❌ Заказ #${orderId} отменён клиентом. Водитель #${driverId} освобождён.`,
    );
    // Для WebSocket: await this.websocketGateway.sendOrderStatus(driverId, orderId, 'cancelled');
  }

  /**
   * Уведомить об ошибке поиска водителя
   */
  async notifyNoDriversAvailable(orderId: number): Promise<void> {
    this.logger.warn(`⚠️ Нет доступных водителей для заказа #${orderId}`);
    // Можно отправить уведомление диспетчеру
  }

  /**
   * Рассчитать примерное время подачи (в минутах)
   */
  private calculateEstimatedTime(distance: number): number {
    // Примерная скорость 30 км/ч в городе + 5 минут на подачу
    const travelTime = (distance / 30) * 60; // в минутах
    return Math.round(travelTime + 5);
  }
}
