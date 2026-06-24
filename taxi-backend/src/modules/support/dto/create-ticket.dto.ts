import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateTicketDto {
  @ApiProperty({ example: 'Не приехал водитель вовремя' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 42, required: false })
  @IsNumber()
  @IsOptional()
  idOrder?: number;
}