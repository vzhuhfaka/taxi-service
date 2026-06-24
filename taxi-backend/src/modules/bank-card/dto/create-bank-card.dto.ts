import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBankCardDto {
  @ApiProperty({
    example: '1234567812345678',
    description: '16-значный номер карты',
  })
  @IsString()
  @IsNotEmpty()
  @Length(16, 16, {
    message: 'Номер карты должен состоять ровно из 16 символов',
  })
  bankCardNumber: string;
}
