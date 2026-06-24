import { ApiProperty } from '@nestjs/swagger';
import {
  IsIn,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({
    example: 'deposit',
    description:
      'Тип транзакции: deposit, withdraw, order_payment, order_earning, fine',
  })
  @IsString()
  @IsIn(['deposit', 'withdraw', 'order_payment', 'order_earning', 'fine'])
  type: string;

  @ApiProperty({ example: 100.5, description: 'Сумма транзакции' })
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiProperty({
    example: 1,
    description: 'ID кошелька',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  walletId?: number;

  @ApiProperty({
    example: 'Пополнение баланса',
    description: 'Описание транзакции',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
