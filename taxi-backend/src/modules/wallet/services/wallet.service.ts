import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { WalletRepository } from '../repositories/wallet.repository';
import { TransactionRepository } from '../repositories/transaction.repository';
import { Wallet } from '../entities/wallet.entity';
import { Transaction_ } from '../entities/transaction.entity';
import { CreateWalletDto } from '../dto/create-wallet.dto';
import { UpdateWalletDto } from '../dto/update-wallet.dto';

@Injectable()
export class WalletService {
  constructor(
    private readonly walletRepository: WalletRepository,
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async create(dto: CreateWalletDto): Promise<Wallet> {
    const { driverId } = dto;

    const existingWallet = await this.walletRepository.findByDriverId(driverId);
    if (existingWallet) {
      throw new ConflictException(
        `Кошелек для водителя с ID ${driverId} уже существует`,
      );
    }

    return await this.walletRepository.createWallet({ driverId });
  }

  async findByDriverId(driverId: number): Promise<Wallet> {
    const wallet = await this.walletRepository.findByDriverId(driverId);
    if (!wallet) {
      throw new NotFoundException(
        `Кошелек для водителя с ID ${driverId} не найден`,
      );
    }
    return wallet;
  }

  async findByIdWithTransactions(walletId: number): Promise<Wallet> {
    const wallet =
      await this.walletRepository.findByIdWithTransactions(walletId);
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }
    return wallet;
  }

  async updateBalance(
    walletId: number,
    dto: UpdateWalletDto,
  ): Promise<Wallet | null> {
    const wallet = await this.walletRepository.findOne({
      where: { idWallet: walletId },
    });
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }

    await this.walletRepository.updateBalance(walletId, dto.balance);
    return await this.walletRepository.findOne({
      where: { idWallet: walletId },
      relations: ['driver'],
    });
  }

  async getBalance(driverId: number): Promise<{ balance: number }> {
    const wallet = await this.findByDriverId(driverId);
    return { balance: wallet.balance };
  }

  async addFunds(
    walletId: number,
    amount: number,
    description?: string,
  ): Promise<Wallet | null> {
    const wallet = await this.walletRepository.findOne({
      where: { idWallet: walletId },
    });
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }

    const newBalance = Number(wallet.balance) + amount;
    await this.walletRepository.updateBalance(walletId, newBalance);

    // Создаем транзакцию пополнения
    await this.transactionRepository.createTransaction({
      walletId,
      type: 'deposit',
      amount,
      description: description || 'Пополнение баланса',
    });

    return await this.walletRepository.findOne({
      where: { idWallet: walletId },
      relations: ['driver'],
    });
  }

  async withdrawFunds(
    walletId: number,
    amount: number,
    description?: string,
  ): Promise<Wallet | null> {
    const wallet = await this.walletRepository.findOne({
      where: { idWallet: walletId },
    });
    if (!wallet) {
      throw new NotFoundException(`Кошелек с ID ${walletId} не найден`);
    }

    if (Number(wallet.balance) < amount) {
      throw new ConflictException(`Недостаточно средств на кошельке`);
    }

    const newBalance = Number(wallet.balance) - amount;
    await this.walletRepository.updateBalance(walletId, newBalance);

    // Создаем транзакцию списания
    await this.transactionRepository.createTransaction({
      walletId,
      type: 'withdraw',
      amount,
      description: description || 'Списание средств',
    });

    return await this.walletRepository.findOne({
      where: { idWallet: walletId },
      relations: ['driver'],
    });
  }
}
