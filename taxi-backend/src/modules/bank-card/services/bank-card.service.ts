import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { BankCardRepository } from '../repositories/bank-card.repository';
import { ClientRepository } from 'src/modules/client/repository/client.repository';
import { CreateBankCardDto } from '../dto/create-bank-card.dto';

@Injectable()
export class BankCardService {
  constructor(
    private readonly bankCardRepository: BankCardRepository,
    private readonly clientRepository: ClientRepository,
  ) {}

  async linkCard(dto: CreateBankCardDto, userId: number) {
    const client = await this.clientRepository.findByUserId(userId);
    if (!client)
      throw new NotFoundException(
        `Профиль клиента для пользователя с ID ${userId} не найден`,
      );

    const existingCard = await this.bankCardRepository.findOne({
      where: {
        bankCardNumber: dto.bankCardNumber,
        client: { idClient: client.idClient },
      },
    });
    if (existingCard)
      throw new ConflictException('Эта карта уже привязана к вашему профилю');

    return await this.bankCardRepository.linkCard(
      client.idClient,
      dto.bankCardNumber,
    );
  }

  async unlinkCard(cardId: number, userId: number): Promise<void> {
    const client = await this.clientRepository.findByUserId(userId);
    if (!client)
      throw new NotFoundException(
        `Профиль клиента для пользователя с ID ${userId} не найден`,
      );

    const card = await this.bankCardRepository.findOne({
      where: { idBankCard: cardId },
      relations: ['client'],
    });

    if (!card)
      throw new NotFoundException(`Банковская карта с ID ${cardId} не найдена`);

    if (card.client.idClient !== client.idClient)
      throw new ForbiddenException('Вы не можете удалить чужую карту');

    await this.bankCardRepository.delete(cardId);
  }

  async getMyCards(userId: number) {
    const client = await this.clientRepository.findByUserId(userId);
    if (!client) throw new NotFoundException(`Профиль клиента не найден`);

    return await this.bankCardRepository.find({
      where: { client: { idClient: client.idClient } },
    });
  }
}
