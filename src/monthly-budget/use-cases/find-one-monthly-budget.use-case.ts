import { InjectRepository } from "@nestjs/typeorm";
import { MonthlyBudget } from "../entities/monthly-budget.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindOneMonthlyBudgetUseCase {
  constructor(
    @InjectRepository(MonthlyBudget)
    private readonly monthlyBudgetRepository: Repository<MonthlyBudget>,
  ) { }

  public execute(id: string) {
    return this.monthlyBudgetRepository.findOneOrFail({ where: { id } });
  }
}
