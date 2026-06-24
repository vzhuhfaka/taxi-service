import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Dispatcher } from '../entities/dispatcher.entity';

@Injectable()
export class DispatcherRepository extends Repository<Dispatcher> {
  constructor(private dataSource: DataSource) {
    super(Dispatcher, dataSource.createEntityManager());
  }

  async createDispatcher(input: { status: string; idUser: number }): Promise<Dispatcher> {
    const dispatcher = this.create({
      status: input.status,
      user: { idUser: input.idUser },
    });
    return await this.save(dispatcher);
  }

  async findByUserId(userId: number): Promise<Dispatcher | null> {
    return await this.findOne({
      where: {
        user: { idUser: userId },
      },
    });
  }

  async findAvailableDispatcher(): Promise<Dispatcher | null> {
    const query = `
      SELECT d.id_dispatcher AS "idDispatcher", d.status
      FROM dispatcher d
      LEFT JOIN support_ticket st 
        ON d.id_dispatcher = st.id_dispatcher 
        AND st.status IN ('pending', 'in_progress')
      WHERE d.status = 'active'
      GROUP BY d.id_dispatcher
      ORDER BY COUNT(st.id_ticket) ASC
      LIMIT 1;
    `;

    const result = await this.dataSource.query(query);

    if (!result || result.length === 0) {
      return null;
    }

    return this.create({
      idDispatcher: result[0].idDispatcher,
      status: result[0].status,
    });
  }
}