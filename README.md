# taxi-service

Выполнить миграцию
`npm run typeorm migration:generate src/migrations/<YourMigrationName> -- -d datasource.config.ts`

Применить миграцию
`npm run typeorm migration:run -- -d datasource.config.ts`

API

`GET /api/v1/users` - получить список всех пользователей

`GET /api/v1/users?email=example@test.com` - получить определенного пользователя по почте

`POST /api/v1/users/api/v1/users` - создать нового пользователя

`POST /api/v1/auth/login` - получение токена для авторизации


Возможные статусы заказа:
1. created
2. active
3. completed
4. cancelled

Возможные статусы заказа машины:
1. searching(Поиск)
2. assigned(Назначена)
3. arrived(Ожидание)
4. in_trip(В пути)
5. none(Нет) - статус, когда поиск не требуется



Пример использования модуля уведомления
```ts
import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async assignDriverToOrder(orderId: number) {
    // Остальная логика сервиса

    this.eventEmitter.emit('order.driver-found', {
      idClient: 7,
      idOrder: orderId,
      driverName: 'Иванов Иван Иванович',
      driverPhone: '+7 (999) 123-45-67',
      driverRating: 4.95,
      carMark: 'Toyota',
      carModel: 'Camry',
      licensePlate: 'А123АА777',
      arrivalTime: 'через 5 минут',
    });

    return { success: true };
  }
}
```

## User Case
1) /api/v1/users
{
  "email": "ggg2@mail.ru",
  "password": "testpassword123",
  "name": "jojo2",
  "phone_number": "+78126224509"
}
Response body
{
  "id_user": 13,
  "email": "ggg2@mail.ru",
  "name": "jojo2",
  "phone_number": "+78126224509"
}

2) Auth
POST
/api/v1/auth/login
{
  "email": "ggg2@mail.ru",
  "password": "testpassword123"
}	
Response body
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEzLCJlbWFpbCI6ImdnZzJAbWFpbC5ydSIsImlhdCI6MTc4MTY5OTc4Mn0.u46EOPcTFLLb_WyVuO7NIvYEGqpEOpU_uGwOdP7GZ0Q"
}

3) Client
POST
/api/v1/clients
{
  "payMethod": "card"
}
Response body
{
  "idClient": 9,
  "rating": 5,
  "payMethod": "card",
  "user": {
    "idUser": 13
  }
}


## Driver Case
1) /api/v1/users
{
  "email": "ddd2@mail.ru",
  "password": "testpassword1234",
  "name": "jdriver",
  "phone_number": "+78126224509"
}
Response body
{
  "id_user": 14,
  "email": "ddd2@mail.ru",
  "name": "jdriver",
  "phone_number": "+78126224509"
}

2) Auth
POST
/api/v1/auth/login
{
  "email": "ddd2@mail.ru",
  "password": "testpassword1234"
}	
Response body
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjE0LCJlbWFpbCI6ImRkZDJAbWFpbC5ydSIsImlhdCI6MTc4MTcwMDAzMn0.mBkmgk-JV3PBHId1Aaq44RgCWGU44-bEMwxstjZOsgQ"
}

3) Driver
POST
/api/v1/drivers
{
  "drivingExp": "67 years",
  "driverStatus": "active"
}
Response body
{
  "idDriver": 6,
  "user": {
    "idUser": 14
  },
  "rating": 5,
  "drivingExp": "67 years",
  "driverStatus": "active"
}

4) Car
POST
{
  "mark": "Mercedes",
  "model": "G63",
  "yearRelease": 2025,
  "color": "Черный",
  "licensePlate": "O567АА777"
}
Response body
{
  "idCar": 3,
  "driver": {
    "idDriver": 6
  },
  "carType": {
    "idCarType": 2
  },
  "color": "Черный",
  "licensePlate": "O567АА777",
  "carStatus": "none"
}

5) Order
POST
/api/v1/orders
{
  "createdBy": "client",
  "idTariff": 1,
  "departurePoint": "46.8713",
  "destinationPoint": "82.9044"
}
Response body
{
  "idOrder": 24,
  "tariff": {
    "idTariff": 1
  },
  "client": {
    "idClient": 9
  },
  "driver": {
    "idDriver": 3
  },
  "createdBy": "client",
  "distance": 6,
  "carStatus": "searching",
  "basePrice": 90,
  "finalPrice": 90,
  "waitingFine": "0.00",
  "createdAt": "2026-06-17T15:06:28.621Z",
  "arrivedAt": null,
  "startedAt": null,
  "completedAt": null,
  "departurePoint": "46.8713",
  "destinationPoint": "82.9044",
  "status": "created"
}

6) Driver chenged order status
PATCH
/api/v1/orders/{id}/status
Изменение водителем статуса/жизненного цикла заказа
{
  "action": "accepted"
}



## Запуск тестов

`npx jest --config test/jest-e2e.json test/scenarios/user-order-flow.e2e-spec.ts`