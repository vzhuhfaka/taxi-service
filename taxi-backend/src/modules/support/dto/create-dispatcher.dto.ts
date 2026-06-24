import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateDispatcherDto {
  @ApiProperty({ example: 'active', required: false, default: 'active' })
  @IsString()
  @IsOptional()
  status?: string;
}