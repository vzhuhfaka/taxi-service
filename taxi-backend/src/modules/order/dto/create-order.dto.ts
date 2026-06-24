import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export enum CreatedByEnum {
  CLIENT = 'client',
  DISPATCHER = 'dispatcher',
}

export class CreateOrderDto {
  @IsEnum(CreatedByEnum)
  @IsNotEmpty()
  @ApiProperty({ example: 'client' })
  createdBy: CreatedByEnum;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ example: '1' })
  idTariff: number;

  @IsString()
  @ApiProperty({ example: '46.8713' })
  departurePoint: string;

  @IsString()
  @ApiProperty({ example: '82.9044' })
  destinationPoint: string;
}
