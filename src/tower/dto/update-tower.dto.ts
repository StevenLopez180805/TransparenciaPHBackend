import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { TowerStatus } from '../enums/tower-status.enum';
import { CreateTowerDto } from './create-tower.dto';

export class UpdateTowerDto extends PartialType(CreateTowerDto) {
  @ApiPropertyOptional({ enum: TowerStatus })
  @IsOptional()
  @IsEnum(TowerStatus)
  status?: TowerStatus;
}
