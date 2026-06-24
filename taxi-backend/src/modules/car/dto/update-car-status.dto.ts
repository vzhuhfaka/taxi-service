import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsIn, IsNumber } from 'class-validator';

export class UpdateCarStatusDto {
  @ApiProperty({
    example: 'searching',
    description: 'Статус машины: searching, assigned, arrived, in_trip, none',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['searching', 'assigned', 'arrived', 'in_trip', 'none'], {
    message:
      'Неверный статус машины. Допустимые: searching, assigned, arrived, in_trip, none',
  })
  status: string;

  @ApiProperty({
    example: '4',
    description: 'id_driver',
  })
  @IsNumber()
  @IsNotEmpty()
  driverId: number;
}
