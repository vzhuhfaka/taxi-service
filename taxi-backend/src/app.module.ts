import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/user/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { OrderModule } from './modules/order/order.module';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { UtilsModule } from './modules/utils/utils.module';
import { ClientModule } from './modules/client/client.module';
import { BankCardModule } from './modules/bank-card/bank-card.module';
import { NotificationModule } from './modules/notification/notification.module';
import { DriverModule } from './modules/driver/driver.module';
import { CarModule } from './modules/car/car.module';
import { WalletModule } from './modules/wallet/wallet.module';
import { ReviewModule } from './modules/review/review.module';
import { SupportModule } from './modules/support/support.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // Время жизни счетчика в миллисекундах (1 минута)
        limit: 100, // Разрешено максимум 100 запросов в минуту по умолчанию
      },
    ]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
      namingStrategy: new SnakeNamingStrategy(),
      entities: [__dirname + '/../**/*.entity.js'],
    }),
    UsersModule,
    ClientModule,
    DriverModule,
    CarModule,
    AuthModule,
    OrderModule,
    UtilsModule,
    BankCardModule,
    NotificationModule,
    WalletModule,
    ReviewModule,
    SupportModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // Включаем защиту глобально для всех эндпоинтов
    },
  ],
})
export class AppModule {}
