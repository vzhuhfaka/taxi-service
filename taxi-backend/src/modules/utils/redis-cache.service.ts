import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class RedisCacheService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  // Добавить водителя в список исключений заказа
  async addIgnoredDriver(orderId: number, driverId: number): Promise<void> {
    const key = `order:${orderId}:ignored_drivers`;

    // 1. Получаем текущий список исключенных водителей (или пустой массив, если его еще нет)
    const currentIgnored: number[] =
      (await this.cacheManager.get<number[]>(key)) || [];

    // 2. Если водителя еще нет в списке, добавляем его
    if (!currentIgnored.includes(driverId)) {
      currentIgnored.push(driverId);

      // 3. Сохраняем обновленный массив обратно в Redis с TTL 3 минуты (180 000 миллисекунд)
      // В cache-manager v7 TTL передается в миллисекундах
      await this.cacheManager.set(key, currentIgnored, 180 * 1000);
    }
  }

  // Получить всех исключенных водителей для заказа
  async getIgnoredDrivers(orderId: number): Promise<number[]> {
    const key = `order:${orderId}:ignored_drivers`;

    const ignoredDrivers = await this.cacheManager.get<number[]>(key);

    return ignoredDrivers || [];
  }
}
