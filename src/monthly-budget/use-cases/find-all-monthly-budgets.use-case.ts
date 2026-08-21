import { InjectRepository } from "@nestjs/typeorm";
import { MonthlyBudget } from "../entities/monthly-budget.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindAllMonthlyBudgetsUseCase {
  constructor(
    @InjectRepository(MonthlyBudget)
    private readonly monthlyBudgetRepository: Repository<MonthlyBudget>,
  ) { }

  public execute() {
    return this.monthlyBudgetRepository.find({
      order: { year: 'DESC', month: 'DESC' },
    });
  }
}
