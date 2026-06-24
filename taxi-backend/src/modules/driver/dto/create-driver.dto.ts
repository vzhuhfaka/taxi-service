import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateDriverDto {
  @ApiProperty({ example: '3 years' })
  @IsNotEmpty()
  drivingExp: string;

  @ApiProperty({ example: 'active' })
  @IsNotEmpty()
  driverStatus: string;
}
