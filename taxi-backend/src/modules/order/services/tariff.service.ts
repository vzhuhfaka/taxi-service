import { Injectable, ConflictException } from '@nestjs/common';
import { TariffRepository } from '../repositories/tariff.repository';
import { CreateTariffDto } from '../dto/create-tarif.dto';

@Injectable()
export class TariffService {
  constructor(private readonly tariffRepository: TariffRepository) {}

  async createTariff(dto: CreateTariffDto) {
    const exists = await this.tariffRepository.findOne({
      where: { name: dto.name },
    });
    if (exists) {
      throw new ConflictException(
        `Тариф с именем "${dto.name}" уже существует`,
      );
    }

    const newTariff = this.tariffRepository.create(dto);

    return await this.tariffRepository.save(newTariff);
  }
}
