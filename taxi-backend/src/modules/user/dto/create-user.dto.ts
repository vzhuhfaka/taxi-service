import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @ApiProperty({ example: 'ggg@mail.ru' })
  email: string;

  @IsString()
  @MinLength(6)
  @MaxLength(20)
  @ApiProperty({ example: 'testpassword12' })
  password: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @ApiProperty({ example: 'jojo' })
  name: string;

  @IsString()
  @MinLength(4)
  @MaxLength(15)
  @ApiProperty({ example: '+78126224509' })
  phone_number: string;
}
