import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { DispatcherRepository } from '../repositories/dispatcher.repository';
import { Dispatcher } from '../entities/dispatcher.entity';
import { CreateDispatcherDto } from '../dto/create-dispatcher.dto';

@Injectable()
export class DispatcherService {
  constructor(private readonly dispatcherRepository: DispatcherRepository) {}

  async create(dto: CreateDispatcherDto, userId: number): Promise<Dispatcher> {
    const existingDispatcher = await this.dispatcherRepository.findByUserId(userId);
    if (existingDispatcher) {
      throw new ConflictException(`Профиль диспетчера для пользователя с ID ${userId} уже существует`);
    }

    return await this.dispatcherRepository.createDispatcher({
      status: dto.status ?? 'active',
      idUser: userId,
    });
  }

  async findByUserId(userId: number): Promise<Dispatcher | null> {
    const dispatcher = await this.dispatcherRepository.findByUserId(userId);
    if (!dispatcher) {
      throw new NotFoundException(`Профиль диспетчера для пользователя с ID ${userId} не найден`);
    }
    return dispatcher;
  }
}