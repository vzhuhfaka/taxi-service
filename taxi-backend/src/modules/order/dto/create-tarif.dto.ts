import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateTariffDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  carClass: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  fineCoef: number;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  priceCoef: number;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  pricePerKm: number;
}
