import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';

export class FinalizeApartmentAssignmentDto {
  @ApiPropertyOptional({
    type: String,
    format: 'date',
    description:
      'Fecha de finalización. Si no se envía, se usa la fecha actual.',
    example: '2026-12-31',
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;
}
