import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { ResidentialComplexStatus } from '../enums/residential-complex-status.enum';

export class FilterResidentialComplexDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filtra por nombre (búsqueda parcial)' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Filtra por ciudad (búsqueda parcial)' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ enum: ResidentialComplexStatus })
  @IsOptional()
  @IsEnum(ResidentialComplexStatus)
  status?: ResidentialComplexStatus;
}
