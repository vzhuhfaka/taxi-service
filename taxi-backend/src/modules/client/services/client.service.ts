import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { ClientRepository } from '../repository/client.repository';
import { CreateClientDto } from '../dto/create-client.dto';
import { Client } from '../entities/client.entity';
import { UpdatePayMethodDto } from '../dto/update-pay-method.dto';

@Injectable()
export class ClientService {
  constructor(private readonly clientRepository: ClientRepository) {}

  async create(
    dto: CreateClientDto,
    user: { sub: number; email: string },
  ): Promise<Client | null> {
    const { payMethod } = dto;

    const existingClient = await this.clientRepository.findOne({
      where: { user: { idUser: user.sub } as any },
    });

    if (existingClient)
      throw new ConflictException(
        `Профиль клиента для пользователя с ID ${user.sub} уже существует`,
      );

    const client = await this.clientRepository.createClient({
      payMethod: payMethod,
      idUser: user.sub,
    });
    return client;
  }

  async findByUserId(id: number): Promise<Client | null> {
    return await this.clientRepository.findByUserId(id);
  }

  async updatePayMethod(
    dto: UpdatePayMethodDto,
    userId: number,
  ): Promise<Client | null> {
    const { newPayMethod } = dto;

    const client = await this.clientRepository.findByUserId(userId);
    if (!client) {
      throw new NotFoundException(
        `Профиль клиента для пользователя с ID ${userId} не найден`,
      );
    }

    return await this.clientRepository.updatePayMethod(
      client.idClient,
      newPayMethod,
    );
  }

  async updateRating(idClient: number, avgRating: number): Promise<void> {
    await this.clientRepository.update({ idClient }, { rating: avgRating });
  }
}
