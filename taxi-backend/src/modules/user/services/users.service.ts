import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { UsersRepository } from '../repositories/users.repository';
import { CreateUserDto } from '../dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { ISaveUserResponse } from '../interfaces/user-response.interface';

@Injectable()
export class UsersService {
  constructor(private usersRepository: UsersRepository) {}

  async findByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findByEmail(email);
    if (!user)
      throw new NotFoundException(`User with email ${email} not found`);
    return user;
  }

  async findAll(): Promise<User[]> {
    const users = await this.usersRepository.findAllUsers();
    return users;
  }

  async create(createUserDto: CreateUserDto): Promise<ISaveUserResponse> {
    const existingUser = await this.usersRepository.findByEmail(
      createUserDto.email,
    );
    if (existingUser)
      throw new ConflictException(
        `User with email ${createUserDto.email} already exists`,
      );

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.usersRepository.createUser(
      createUserDto.email,
      createUserDto.phone_number,
      createUserDto.name,
      hashedPassword,
    );

    return {
      id_user: user.idUser,
      email: user.email,
      name: user.name,
      phone_number: user.phoneNumber,
    };
  }
}
