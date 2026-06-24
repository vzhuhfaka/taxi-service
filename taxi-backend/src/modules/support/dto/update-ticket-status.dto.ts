import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsIn } from 'class-validator';

export class UpdateTicketStatusDto {
  @ApiProperty({ example: 'in_progress', enum: ['pending', 'in_progress', 'resolved', 'closed'] })
  @IsString()
  @IsIn(['pending', 'in_progress', 'resolved', 'closed'])
  status: string;
}