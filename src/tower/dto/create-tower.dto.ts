import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateTowerDto {
  @ApiProperty({ maxLength: 100, example: 'Torre A' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ minimum: 0, example: 20 })
  @IsOptional()
  @IsInt()
  @Min(0)
  floorCount?: number;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  residentialComplexId!: string;
}
