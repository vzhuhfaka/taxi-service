import { Injectable, Query } from '@nestjs/common';
import { User } from 'src/modules/user/entities/user.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class AuthRepository extends Repository<User> {
  constructor(private dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }
}
