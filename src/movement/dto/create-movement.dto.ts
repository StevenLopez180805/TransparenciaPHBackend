import {
  IsEnum,
  IsNumber,
  IsDateString,
  IsString,
  IsUUID,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';
import { MovementType } from '../types';

export class CreateMovementDto {
  @IsEnum(MovementType)
  type!: MovementType;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsDateString()
  date!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(1000)
  description!: string;

  @IsUUID()
  categoryId!: string;
}
