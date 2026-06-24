import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class SignInDto {
  @IsNotEmpty({ message: 'Email cannot be empty' })
  @ApiProperty({ example: 'ggg@mail.ru' })
  email: string;

  @IsNotEmpty({ message: 'Password cannot be empty' })
  @ApiProperty({ example: 'testpassword12' })
  password: string;
}
