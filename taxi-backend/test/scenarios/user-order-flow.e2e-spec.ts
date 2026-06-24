import request from 'supertest';

describe('Сценарий: Полный жизненный цикл заказа', () => {
  const baseUrl = process.env.API_URL || 'http://localhost:8000';

  // Генерируем уникальные данные, чтобы тест можно было запускать бесконечно
  const uniqueId = Date.now();

  const userClient = {
    email: `userClient_${uniqueId}@mail.ru`,
    password: 'Password123!',
    name: `testnameClient_${uniqueId}`,
    phoneNumber: '+79199397941',
  };

  const userDriver = {
    email: `userDriver_${uniqueId}@mail.ru`,
    password: 'Password123!',
    name: `testnameDriver_${uniqueId}`,
    phoneNumber: '+79199397942', // Сделаем уникальным, если в БД стоит Unique constraint
  };

  // Данные для сущностей
  const clientData = {
    payMethod: 'card',
  };

  const driverData = {
    drivingExp: '3 years',
    driverStatus: 'active',
  };

  const carData = {
    mark: 'Audi',
    model: 'Q3',
    yearRelease: 2010,
    color: 'Черный',
    licensePlate: `А${String(uniqueId).slice(-3)}АА77`, // Строка формата гос-номера
  };

  const userDispatcher = {
    email: `userDispatcher_${uniqueId}@mail.ru`,
    password: 'Password123!',
    name: `testnameDispatcher_${uniqueId}`,
    phoneNumber: '+79199397943',
  };

  const dispatcherData = {
    status: 'active',
  };

  let dispatcherToken: string;
  let dispatcherId: number;
  let ticketId: number;

  // Переменные для хранения данных между шагами
  let clientToken: string;
  let driverToken: string;
  
  let orderId: number;

  // ==========================================
  // БЛОК КЛИЕНТА (ШАГИ 1 - 3)
  // ==========================================

  it('1. POST /api/v1/users -> Должен создать пользователя', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/users')
      .send({
        email: userClient.email,
        password: userClient.password,
        name: userClient.name,
        phone_number: userClient.phoneNumber,
      })
      .expect(201);

    expect(response.body).toHaveProperty('id_user');
  });

  it('2. POST /api/v1/auth/login -> Должен авторизовать клиента и вернуть токен', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/auth/login')
      .send({
        email: userClient.email,
        password: userClient.password,
      })
      .expect(201);

    expect(response.body).toHaveProperty('access_token');
    clientToken = response.body.access_token;
  });
  
  it('3. POST /api/v1/clients -> Должен создать профиль клиента', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/clients')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        payMethod: clientData.payMethod,
      })
      .expect(201);

    expect(response.body).toHaveProperty('idClient');
  });

  // ==========================================
  // БЛОК ВОДИТЕЛЯ (ШАГИ 4 - 7)
  // ==========================================

  it('4. POST /api/v1/users -> Должен создать пользователя (водителя)', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/users')
      .send({
        email: userDriver.email,
        password: userDriver.password,
        name: userDriver.name,
        phone_number: userDriver.phoneNumber,
      })
      .expect(201);

    expect(response.body).toHaveProperty('id_user');
  });

  it('5. POST /api/v1/auth/login -> Должен авторизовать водителя и вернуть токен', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/auth/login')
      .send({
        email: userDriver.email,
        password: userDriver.password,
      })
      .expect(201);

    expect(response.body).toHaveProperty('access_token');
    driverToken = response.body.access_token;
  });

  it('6. POST /api/v1/drivers -> Должен создать профиль водителя', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/drivers')
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        drivingExp: driverData.drivingExp,
        driverStatus: driverData.driverStatus,
      })
      .expect(201);

    expect(response.body).toHaveProperty('idDriver');
  });

  it('7. POST /api/v1/cars -> Должен добавить автомобиль водителю', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/cars')
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        mark: carData.mark,
        model: carData.model,
        yearRelease: carData.yearRelease, // Как number из CreateCarDto
        color: carData.color,
        licensePlate: carData.licensePlate,
      })
      .expect(201);

    expect(response.body).toHaveProperty('idCar');
  });

  it('7.1. POST /api/v1/cars/geoposition -> Должен успешно обновить геопозицию автомобиля', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/cars/geoposition')
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        latitude: 59.93428,
        longitude: 59.95000,
      })
      .expect(201);

    expect(response.body).toHaveProperty('idGeoposition');
  });

  // ==========================================
  // ЖИЗНЕННЫЙ ЦИКЛ ЗАКАЗА (ШАГИ 8 - 12)
  // ==========================================

  it('8. POST /api/v1/orders -> Клиент должен создать заказ', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/orders')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        createdBy: 'client',
        idTariff: 1,
        departurePoint: '59.93428',
        destinationPoint: '59.95000',
      })
      .expect(201);

    expect(response.body).toHaveProperty('idOrder');
    orderId = response.body.idOrder;
  });

  it('9. PATCH /api/v1/orders/:id/status -> Водитель принимает заказ', async () => {
    console.log(orderId)
    const response = await request(baseUrl)
      .patch(`/api/v1/orders/${orderId}/status`)
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        action: 'accepted',
      })
      .expect(200);

    expect(response.body.status).toBe('active');
  });

  it('10. PATCH /api/v1/orders/:id/status -> Водитель прибыл на заказ', async () => {
    const response = await request(baseUrl)
      .patch(`/api/v1/orders/${orderId}/status`)
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        action: 'arrived',
      })
      .expect(200);

    expect(response.body.status).toBe('active');
  });

  it('11. PATCH /api/v1/orders/:id/status -> Водитель поехал в точку назначения', async () => {
    const response = await request(baseUrl)
      .patch(`/api/v1/orders/${orderId}/status`)
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        action: 'in_trip',
      })
      .expect(200);

    expect(response.body.status).toBe('active');
  });

  it('12. PATCH /api/v1/orders/:id/status -> Водитель прибыл на точку назначения (завершил)', async () => {
    const response = await request(baseUrl)
      .patch(`/api/v1/orders/${orderId}/status`)
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        action: 'completed',
      })
      .expect(200);

    expect(response.body.status).toBe('completed');
  });

  // ==========================================
  // СИСТЕМА ОТЗЫВОВ (ШАГИ 13 - 14)
  // ==========================================

  it('13. POST /api/v1/reviews/by-driver -> Водитель ставит отзыв на клиента', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/reviews/by-driver')
      .set('Authorization', `Bearer ${driverToken}`)
      .send({
        idOrder: orderId,
        rating: 3,
        comment: 'Адекватный пассажир',
      })
      .expect(201);

    expect(response.body).toHaveProperty('idDriverReview'); 
  });

  it('14. POST /api/v1/reviews/by-client -> Клиент ставит отзыв на водителя заказа', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/reviews/by-client')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        idOrder: orderId,
        rating: 3,
        comment: 'Всё супер, доехали быстро!',
      })
      .expect(201);

    expect(response.body).toHaveProperty('idClientReview');
  });

  // ==========================================
  // БЛОК ДИСПЕТЧЕРА И ПОДДЕРЖКИ (ШАГИ 15 - 20)
  // ==========================================

  it('15. POST /api/v1/users -> Должен создать пользователя (диспетчера)', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/users')
      .send({
        email: userDispatcher.email,
        password: userDispatcher.password,
        name: userDispatcher.name,
        phone_number: userDispatcher.phoneNumber,
      })
      .expect(201);

    expect(response.body).toHaveProperty('id_user');
  });

  it('16. POST /api/v1/auth/login -> Должен авторизовать диспетчера и вернуть токен', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/auth/login')
      .send({
        email: userDispatcher.email,
        password: userDispatcher.password,
      })
      .expect(201);

    expect(response.body).toHaveProperty('access_token');
    dispatcherToken = response.body.access_token;
  });

  it('17. POST /api/v1/dispatchers -> Должен создать профиль диспетчера', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/dispatchers')
      .set('Authorization', `Bearer ${dispatcherToken}`)
      .send({
        status: dispatcherData.status,
      })
      .expect(201);

    expect(response.body).toHaveProperty('idDispatcher');
    dispatcherId = response.body.idDispatcher;
  });

  it('18. POST /api/v1/support/tickets -> Клиент должен успешно создать тикет в поддержку', async () => {
    const response = await request(baseUrl)
      .post('/api/v1/support/tickets')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        description: 'Списались деньги дважды за последнюю поездку',
      })
      .expect(201);

    expect(response.body).toHaveProperty('idTicket');
    ticketId = response.body.idTicket;

    if (response.body.dispatcher && response.body.dispatcher.idDispatcher) {
      dispatcherId = response.body.dispatcher.idDispatcher;
    }
  });

  it('19. PATCH /api/v1/support/tickets/:id/status -> Диспетчер должен обновить статус тикета', async () => {
    const response = await request(baseUrl)
      .patch(`/api/v1/support/tickets/${ticketId}/status`)
      .set('Authorization', `Bearer ${dispatcherToken}`)
      .send({
        status: 'in_progress',
      })
      .expect(200);

    expect(response.body.status).toBe('in_progress');
  });

  it('20. Get /api/v1/support/dispatchers/:id/active-tickets -> Должен вернуть активные тикеты диспетчера', async () => {
    const response = await request(baseUrl)
      .get(`/api/v1/support/dispatchers/${dispatcherId}/active-tickets`)
      .set('Authorization', `Bearer ${dispatcherToken}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    
    // Проверяем, что тикет присутствует в списке активных задач диспетчера
    const currentTicket = response.body.find((t: any) => t.idTicket === ticketId);
    expect(currentTicket).toBeDefined();
    expect(currentTicket.status).toBe('in_progress');
  });
});