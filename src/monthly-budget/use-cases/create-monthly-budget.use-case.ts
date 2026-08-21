import { InjectRepository } from "@nestjs/typeorm";
import { MonthlyBudget } from "../entities/monthly-budget.entity";
import { Repository } from "typeorm";
import { ConflictException, Injectable } from "@nestjs/common";
import { CreateMonthlyBudgetDto } from "../dto/create-monthly-budget.dto";
import { User } from "../../user/entities/user.entity";

@Injectable()
export class CreateMonthlyBudgetUseCase {
  constructor(
    @InjectRepository(MonthlyBudget)
    private readonly monthlyBudgetRepository: Repository<MonthlyBudget>,
  ) { }

  public async execute(createMonthlyBudgetDto: CreateMonthlyBudgetDto, createdBy: User) {
    const existingBudget = await this.monthlyBudgetRepository.findOneBy({
      month: createMonthlyBudgetDto.month,
      year: createMonthlyBudgetDto.year,
    });

    if (existingBudget) {
      throw new ConflictException('A monthly budget already exists for this month and year');
    }

    const monthlyBudget = this.monthlyBudgetRepository.create({
      ...createMonthlyBudgetDto,
      createdBy,
    });
    return this.monthlyBudgetRepository.save(monthlyBudget);
  }
}
