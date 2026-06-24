import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class UpdateOrderStatusDto {
  @ApiProperty({
    example: 'accepted',
    description:
      'Действие водителя: accepted, rejected, arrived, in_trip, completed',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['accepted', 'rejected', 'arrived', 'in_trip', 'completed'])
  action: string;
}
