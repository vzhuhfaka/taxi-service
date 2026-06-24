import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Client } from '../entities/client.entity';
import { ICreateClientDbInput } from '../interfaces/create-client.interface';

@Injectable()
export class ClientRepository extends Repository<Client> {
  constructor(private dataSource: DataSource) {
    super(Client, dataSource.createEntityManager());
  }

  async createClient(input: ICreateClientDbInput): Promise<Client> {
    const client = this.create({
      payMethod: input.payMethod,
      user: { idUser: input.idUser },
    });
    return await this.save(client);
  }

  async findByUserId(userId: number): Promise<Client | null> {
    return await this.findOne({
      where: {
        user: { idUser: userId },
      },
    });
  }

  async updatePayMethod(clientId: number, newPayMethod: string) {
    await this.update({ idClient: clientId }, { payMethod: newPayMethod });

    return await this.findOne({ where: { idClient: clientId } });
  }
}
