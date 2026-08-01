import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { ApartmentAssignmentStatus } from '../enums/apartment-assignment-status.enum';
import { ApartmentRelationshipType } from '../enums/apartment-relationship-type.enum';

export class FilterApartmentAssignmentDto extends PaginationQueryDto {
  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  apartmentId?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  userId?: string;

  @ApiPropertyOptional({ enum: ApartmentRelationshipType })
  @IsOptional()
  @IsEnum(ApartmentRelationshipType)
  relationshipType?: ApartmentRelationshipType;

  @ApiPropertyOptional({ enum: ApartmentAssignmentStatus })
  @IsOptional()
  @IsEnum(ApartmentAssignmentStatus)
  status?: ApartmentAssignmentStatus;
}
