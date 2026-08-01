import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { ApartmentStatus } from '../enums/apartment-status.enum';

export class FilterApartmentDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filtra por número (búsqueda parcial)' })
  @IsOptional()
  @IsString()
  number?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  towerId?: string;

  @ApiPropertyOptional({ enum: ApartmentStatus })
  @IsOptional()
  @IsEnum(ApartmentStatus)
  status?: ApartmentStatus;
}
