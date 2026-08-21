import { InjectRepository } from "@nestjs/typeorm";
import { FinanceCategory } from "../entities/finance-category.entity";
import { MonthlyBudget } from "../../monthly-budget/entities/monthly-budget.entity";
import { Repository } from "typeorm";
import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateFinanceCategoryDto } from "../dto/create-finance-category.dto";
import { User } from "../../user/entities/user.entity";

@Injectable()
export class CreateFinanceCategoryUseCase {
  constructor(
    @InjectRepository(FinanceCategory)
    private readonly financeCategoryRepository: Repository<FinanceCategory>,
    @InjectRepository(MonthlyBudget)
    private readonly monthlyBudgetRepository: Repository<MonthlyBudget>,
  ) { }

  public async execute(createFinanceCategoryDto: CreateFinanceCategoryDto, createdBy: User) {
    const monthlyBudget = await this.monthlyBudgetRepository.findOneBy({
      id: createFinanceCategoryDto.budgetId,
    });
    if (!monthlyBudget) {
      throw new NotFoundException('Monthly budget not found');
    }

    const existingCategory = await this.financeCategoryRepository.findOneBy({
      name: createFinanceCategoryDto.name,
      monthlyBudget: { id: createFinanceCategoryDto.budgetId },
    });
    if (existingCategory) {
      throw new ConflictException('A finance category with this name already exists for this monthly budget');
    }

    const financeCategory = this.financeCategoryRepository.create({
      name: createFinanceCategoryDto.name,
      description: createFinanceCategoryDto.description,
      monthlyBudget,
      createdBy,
    });
    return this.financeCategoryRepository.save(financeCategory);
  }
}
