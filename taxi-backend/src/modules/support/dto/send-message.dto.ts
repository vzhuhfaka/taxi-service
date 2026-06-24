import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class SendMessageDto {
  @IsNumber()
  @IsNotEmpty()
  idTicket: number;

  @IsString()
  @IsNotEmpty()
  text: string;
}