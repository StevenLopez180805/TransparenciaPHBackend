import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinanceCategory } from './entities/finance-category.entity';
import { MonthlyBudget } from '../monthly-budget/entities/monthly-budget.entity';
import { FinanceCategoryController } from './finance-category.controller';
import {
  CreateFinanceCategoryUseCase,
  FindAllFinanceCategoriesUseCase,
  FindOneFinanceCategoryUseCase,
} from "./use-cases";

@Module({
  imports: [
    TypeOrmModule.forFeature([FinanceCategory, MonthlyBudget]),
  ],
  providers: [
    CreateFinanceCategoryUseCase,
    FindAllFinanceCategoriesUseCase,
    FindOneFinanceCategoryUseCase,
  ],
  controllers: [FinanceCategoryController],
})
export class FinanceCategoryModule {}
