import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateGeopositionDto {
  @ApiProperty({ example: 59.93428, description: 'Широта' })
  @IsNumber()
  @IsNotEmpty()
  latitude: number;

  @ApiProperty({ example: 30.335098, description: 'Долгота' })
  @IsNumber()
  @IsNotEmpty()
  longitude: number;
}
