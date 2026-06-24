import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Transaction_ } from '../entities/transaction.entity';
import { ICreateTransactionDbInput } from '../interfaces/create-transaction.interface';

@Injectable()
export class TransactionRepository extends Repository<Transaction_> {
  constructor(private dataSource: DataSource) {
    super(Transaction_, dataSource.createEntityManager());
  }

  async createTransaction(
    input: ICreateTransactionDbInput,
  ): Promise<Transaction_ | null> {
    const transaction = this.create({
      type: input.type,
      amount: input.amount,
      description: input.description,
      wallet: { idWallet: input.walletId },
    });
    return await this.save(transaction);
  }

  async findByWalletId(walletId: number): Promise<Transaction_[]> {
    return await this.find({
      where: {
        wallet: { idWallet: walletId },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findByDriverId(driverId: number): Promise<Transaction_[]> {
    return await this.createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.wallet', 'wallet')
      .leftJoinAndSelect('wallet.driver', 'driver')
      .where('driver.idDriver = :driverId', { driverId })
      .orderBy('transaction.createdAt', 'DESC')
      .getMany();
  }

  async getTransactionsByDateRange(
    walletId: number,
    startDate: Date,
    endDate: Date,
  ): Promise<Transaction_[]> {
    return await this.createQueryBuilder('transaction')
      .where('transaction.wallet.idWallet = :walletId', { walletId })
      .andWhere('transaction.createdAt BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })
      .orderBy('transaction.createdAt', 'DESC')
      .getMany();
  }

  async getTotalEarnings(driverId: number): Promise<number> {
    const result = await this.createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.wallet', 'wallet')
      .leftJoinAndSelect('wallet.driver', 'driver')
      .where('driver.idDriver = :driverId', { driverId })
      .andWhere('transaction.type = :type', { type: 'order_earning' })
      .select('SUM(transaction.amount)', 'total')
      .getRawOne();

    return parseFloat(result?.total || '0');
  }
}
