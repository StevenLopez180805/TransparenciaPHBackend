import { InjectRepository } from "@nestjs/typeorm";
import { MonthlyBudget } from "../entities/monthly-budget.entity";
import { Movement } from "../../movement/entities/movement.entity";
import { MovementType } from "../../movement/types";
import { FinanceCategory } from "../../finance-category/entities/finance-category.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

export interface CategorySummary {
  category: FinanceCategory;
  totalIncome: number;
  totalExpense: number;
  movementsCount: number;
}

@Injectable()
export class GetMonthlyBudgetSummaryUseCase {
  constructor(
    @InjectRepository(MonthlyBudget)
    private readonly monthlyBudgetRepository: Repository<MonthlyBudget>,
    @InjectRepository(Movement)
    private readonly movementRepository: Repository<Movement>,
  ) { }

  public async execute(id: string) {
    const budget = await this.monthlyBudgetRepository.findOneOrFail({ where: { id } });
    const movements = await this.movementRepository.find({ where: { budget: { id } } });

    const categorySummaries = new Map<string, CategorySummary>();
    let totalIncome = 0;
    let totalExpense = 0;

    for (const movement of movements) {
      const amount = Number(movement.amount);
      const isIncome = movement.type === MovementType.INCOME;

      if (isIncome) totalIncome += amount;
      else totalExpense += amount;

      const categorySummary = categorySummaries.get(movement.category.id) ?? {
        category: movement.category,
        totalIncome: 0,
        totalExpense: 0,
        movementsCount: 0,
      };
      if (isIncome) categorySummary.totalIncome += amount;
      else categorySummary.totalExpense += amount;
      categorySummary.movementsCount += 1;
      categorySummaries.set(movement.category.id, categorySummary);
    }

    const initialAmount = Number(budget.initialAmount);
    const expectedClosingAmount = Number(budget.expectedClosingAmount);
    const projectedClosingAmount = initialAmount + totalIncome - totalExpense;

    return {
      budget,
      totalIncome,
      totalExpense,
      netAmount: totalIncome - totalExpense,
      projectedClosingAmount,
      variance: projectedClosingAmount - expectedClosingAmount,
      categories: Array.from(categorySummaries.values()),
    };
  }
}
