import { Injectable, NotFoundException } from '@nestjs/common';
import { TransactionRepository } from '../repositories/transaction.repository';
import { WalletRepository } from '../repositories/wallet.repository';
import { Transaction_ } from '../entities/transaction.entity';
import { CreateTransactionDto } from '../dto/create-transaction.dto';
import { WalletService } from './wallet.service';

@Injectable()
export class TransactionService {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly walletRepository: WalletRepository,
    private readonly walletService: WalletService,
  ) {}

  async create(dto: CreateTransactionDto): Promise<Transaction_ | null> {
    const { walletId, type, amount, description } = dto;

    if (!walletId) {
      throw new NotFoundException(
        'ID кошелька обязательно для создания транзакции',
      );
    }

    const wallet = await this.walletRepository.findOne({
      where: { idWallet: walletId },
    });
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }

    // Обновляем баланс в зависимости от типа транзакции
    const currentBalance = Number(wallet.balance);
    let newBalance: number;

    if (type === 'deposit' || type === 'order_earning') {
      newBalance = currentBalance + amount;
    } else if (
      type === 'withdraw' ||
      type === 'order_earning' ||
      type === 'fine'
    ) {
      if (currentBalance < amount) {
        throw new NotFoundException(`Недостаточно средств на кошельке`);
      }
      newBalance = currentBalance - amount;
    } else {
      throw new NotFoundException(`Неизвестный тип транзакции`);
    }

    // Обновляем баланс кошелька
    await this.walletRepository.updateBalance(walletId, newBalance);

    // Создаем транзакцию
    return await this.transactionRepository.createTransaction({
      walletId,
      type,
      amount,
      description,
    });
  }

  async findByWalletId(walletId: number): Promise<Transaction_[]> {
    const wallet = await this.walletRepository.findOne({
      where: { idWallet: walletId },
    });
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }
    return await this.transactionRepository.findByWalletId(walletId);
  }

  async findByDriverId(driverId: number): Promise<Transaction_[]> {
    return await this.transactionRepository.findByDriverId(driverId);
  }

  async getTransactionHistory(walletId: number): Promise<Transaction_[]> {
    return await this.findByWalletId(walletId);
  }

  async getTotalEarnings(driverId: number): Promise<{ totalEarnings: number }> {
    const total = await this.transactionRepository.getTotalEarnings(driverId);
    return { totalEarnings: total };
  }

  async getTransactionStats(driverId: number): Promise<{
    totalEarnings: number;
    totalSpent: number;
    totalFines: number;
    transactionCount: number;
  }> {
    const transactions =
      await this.transactionRepository.findByDriverId(driverId);

    let totalEarnings = 0;
    let totalSpent = 0;
    let totalFines = 0;

    transactions.forEach((transaction) => {
      if (
        transaction.type === 'order_earning' ||
        transaction.type === 'deposit'
      ) {
        totalEarnings += Number(transaction.amount);
      } else if (
        transaction.type === 'withdraw' ||
        transaction.type === 'order_payment'
      ) {
        totalSpent += Number(transaction.amount);
      } else if (transaction.type === 'fine') {
        totalFines += Number(transaction.amount);
      }
    });

    return {
      totalEarnings,
      totalSpent,
      totalFines,
      transactionCount: transactions.length,
    };
  }
}
