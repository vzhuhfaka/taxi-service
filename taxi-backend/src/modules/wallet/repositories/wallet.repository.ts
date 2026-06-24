import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Wallet } from '../entities/wallet.entity';
import { ICreateWalletDbInput } from '../interfaces/create-wallet.interface';

@Injectable()
export class WalletRepository extends Repository<Wallet> {
  constructor(private dataSource: DataSource) {
    super(Wallet, dataSource.createEntityManager());
  }

  async createWallet(input: ICreateWalletDbInput): Promise<Wallet> {
    const wallet = this.create({
      balance: 0,
      driver: { idDriver: input.driverId },
    });
    return await this.save(wallet);
  }

  async findByDriverId(driverId: number): Promise<Wallet | null> {
    return await this.findOne({
      where: {
        driver: { idDriver: driverId },
      },
      relations: ['driver'],
    });
  }

  async findByIdWithTransactions(walletId: number): Promise<Wallet | null> {
    return await this.findOne({
      where: { idWallet: walletId },
      relations: ['transactions', 'driver'],
      order: {
        transactions: {
          createdAt: 'DESC',
        },
      },
    });
  }

  async updateBalance(walletId: number, newBalance: number): Promise<void> {
    await this.update(
      { idWallet: walletId },
      {
        balance: newBalance,
        updatedAt: new Date(),
      },
    );
  }
}
