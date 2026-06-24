import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientModule } from 'src/modules/client/client.module';
import { BankCard } from './entities/bank-card.entity';
import { BankCardController } from './controllers/bank-card.controller';
import { BankCardService } from './services/bank-card.service';
import { BankCardRepository } from './repositories/bank-card.repository';

@Module({
  imports: [TypeOrmModule.forFeature([BankCard]), ClientModule],
  controllers: [BankCardController],
  providers: [BankCardService, BankCardRepository],
})
export class BankCardModule {}
