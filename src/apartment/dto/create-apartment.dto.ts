import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateApartmentDto {
  @ApiProperty({ maxLength: 20, example: 'A-301' })
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  number!: string;

  @ApiProperty({ minimum: 1, example: 3 })
  @IsInt()
  @Min(1)
  floor!: number;

  @ApiPropertyOptional({
    description: 'Coeficiente de copropiedad',
    example: 0.0125,
  })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsPositive()
  coefficient?: number;

  @ApiPropertyOptional({
    description: 'Cuota de administración específica para este apartamento',
    example: 250000,
  })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  administrationFee?: number;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  towerId!: string;
}
