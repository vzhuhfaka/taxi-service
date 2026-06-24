import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateCarDto {
  @ApiProperty({ example: 'Toyota' })
  @IsString()
  @IsNotEmpty()
  mark: string;

  @ApiProperty({ example: 'Camry' })
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty({ example: 2022 })
  @IsNumber()
  yearRelease: number;

  @ApiProperty({ example: 'Черный' })
  @IsString()
  @IsNotEmpty()
  color: string;

  @ApiProperty({ example: 'А123АА777' })
  @IsString()
  @IsNotEmpty()
  licensePlate: string;
}
