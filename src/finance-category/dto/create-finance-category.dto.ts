import { IsString, IsUUID, MinLength, MaxLength } from 'class-validator';

export class CreateFinanceCategoryDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(1000)
  description!: string;

  @IsUUID()
  budgetId!: string;
}
