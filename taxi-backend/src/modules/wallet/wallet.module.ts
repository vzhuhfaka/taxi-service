import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletController } from './controllers/wallet.controller';
import { TransactionController } from './controllers/transaction.controller';
import { WalletService } from './services/wallet.service';
import { TransactionService } from './services/transaction.service';
import { WalletRepository } from './repositories/wallet.repository';
import { TransactionRepository } from './repositories/transaction.repository';
import { Wallet } from './entities/wallet.entity';
import { Transaction_ } from './entities/transaction.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Wallet, Transaction_])],
  controllers: [WalletController, TransactionController],
  providers: [
    WalletService,
    TransactionService,
    WalletRepository,
    TransactionRepository,
  ],
  exports: [
    WalletService,
    TransactionService,
    WalletRepository,
    TransactionRepository,
  ],
})
export class WalletModule {}
