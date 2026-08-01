import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { TowerStatus } from '../enums/tower-status.enum';

export class FilterTowerDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filtra por nombre (búsqueda parcial)' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ enum: TowerStatus })
  @IsOptional()
  @IsEnum(TowerStatus)
  status?: TowerStatus;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  residentialComplexId?: string;
}
