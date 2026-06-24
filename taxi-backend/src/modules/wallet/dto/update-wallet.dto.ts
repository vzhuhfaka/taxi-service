import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class UpdateWalletDto {
  @ApiProperty({ example: 150.75, description: 'Новый баланс кошелька' })
  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  balance: number;
}
