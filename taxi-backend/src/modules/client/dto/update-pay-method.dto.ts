import { IsNotEmpty, IsString } from 'class-validator';

export class UpdatePayMethodDto {
  @IsString()
  @IsNotEmpty()
  newPayMethod: string;
}
