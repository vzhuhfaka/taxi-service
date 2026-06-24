import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthRepository } from '../respositories/auth.repository';
import { UsersService } from 'src/modules/user/services/users.service';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from '../dto/sign-in.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private authRepository: AuthRepository,
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signIn(dto: SignInDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException(`Incorrect email or password`);

    const isPasswordsEqual = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordsEqual) {
      throw new UnauthorizedException(`Incorrect email or password`);
    }

    const payload = { sub: user.idUser, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
