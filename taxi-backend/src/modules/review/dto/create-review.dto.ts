import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateReviewDto {
  @IsNotEmpty()
  @ApiProperty({ example: '70' })
  idOrder: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ example: '4' })
  rating: number;

  @IsString()
  @ApiProperty({ example: 'Приятный диалог' })
  comment: string;
}
