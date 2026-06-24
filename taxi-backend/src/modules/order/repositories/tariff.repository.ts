import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Tariff } from '../entities/tariff.entity';

@Injectable()
export class TariffRepository extends Repository<Tariff> {
  constructor(private dataSource: DataSource) {
    super(Tariff, dataSource.createEntityManager());
  }

  async findById(idTariff: number): Promise<Tariff | null> {
    return await this.findOne({ where: { idTariff } });
  }
}
