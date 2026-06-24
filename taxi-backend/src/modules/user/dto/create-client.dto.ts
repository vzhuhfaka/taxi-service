import { IsNotEmpty, IsNumber, IsString, Min, Max } from 'class-validator';

export class CreateClientDto {
  @IsNumber()
  @Min(1)
  @Max(5)
  @IsNotEmpty()
  rating: number;

  @IsString()
  @IsNotEmpty()
  payMethod: string;

  @IsNumber()
  @IsNotEmpty()
  idUser: number;
}
