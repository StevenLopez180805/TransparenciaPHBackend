import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateMonthlyBudgetDto {
  @IsInt()
  @Min(1)
  @Max(12)
  month!: number;

  @IsInt()
  @Min(2000)
  year!: number;

  @IsNumber()
  @Min(0)
  initialAmount!: number;

  @IsNumber()
  @Min(0)
  expectedClosingAmount!: number;

  @IsNumber()
  @Min(0)
  executedAmount!: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}
