import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MonthlyBudget } from './entities/monthly-budget.entity';
import { Movement } from '../movement/entities/movement.entity';
import { MonthlyBudgetController } from './monthly-budget.controller';
import {
  CreateMonthlyBudgetUseCase,
  FindAllMonthlyBudgetsUseCase,
  FindOneMonthlyBudgetUseCase,
  GetMonthlyBudgetSummaryUseCase,
} from "./use-cases";

@Module({
  imports: [
    TypeOrmModule.forFeature([MonthlyBudget, Movement]),
  ],
  providers: [
    CreateMonthlyBudgetUseCase,
    FindAllMonthlyBudgetsUseCase,
    FindOneMonthlyBudgetUseCase,
    GetMonthlyBudgetSummaryUseCase,
  ],
  controllers: [MonthlyBudgetController],
})
export class MonthlyBudgetModule {}
