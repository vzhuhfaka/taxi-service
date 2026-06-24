import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class UsersRepository extends Repository<User> {
  constructor(private dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }

  async createUser(
    email: string,
    phoneNumber: string,
    name: string,
    password: string,
  ): Promise<User> {
    const user = this.create({
      email: email,
      phoneNumber: phoneNumber,
      name: name,
      password: password,
    });

    return this.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOne({ where: { email } });
  }

  async findAllUsers(): Promise<User[]> {
    return this.find();
  }
}
