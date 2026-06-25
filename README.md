# taxi-service

Выполнить миграцию
`npm run typeorm migration:generate src/migrations/<YourMigrationName> -- -d datasource.config.ts`

Применить миграцию
`npm run typeorm migration:run -- -d datasource.config.ts`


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


## Запуск тестов

`npx jest --config test/jest-e2e.json test/scenarios/user-order-flow.e2e-spec.ts`
