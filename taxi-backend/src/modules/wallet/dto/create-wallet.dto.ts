import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class CreateWalletDto {
  @ApiProperty({ example: 1, description: 'ID водителя' })
  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  driverId: number;
}
