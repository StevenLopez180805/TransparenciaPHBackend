import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { ApartmentRelationshipType } from '../enums/apartment-relationship-type.enum';

export class CreateApartmentAssignmentDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  apartmentId!: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  userId!: string;

  @ApiProperty({ enum: ApartmentRelationshipType })
  @IsEnum(ApartmentRelationshipType)
  relationshipType!: ApartmentRelationshipType;

  @ApiPropertyOptional({
    default: false,
    description: 'Indica si es el usuario principal del apartamento',
  })
  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;

  @ApiProperty({ type: String, format: 'date', example: '2026-01-01' })
  @IsDateString()
  startDate!: string;

  @ApiPropertyOptional({ type: String, format: 'date', example: '2026-12-31' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ maxLength: 500 })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}
