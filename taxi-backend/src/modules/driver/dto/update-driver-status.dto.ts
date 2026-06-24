import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UpdateDriverStatusDto {
  @ApiProperty({ example: 'inactive' })
  @IsNotEmpty()
  newStatus: string;
}

export class ICreateDriverDbInput {
  drivingExp: string;
  driverStatus: string;
  idUser: number;
}
