import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FindOneMonthlyBudgetUseCase } from './use-cases/find-one-monthly-budget.use-case';
import { FindAllMonthlyBudgetsUseCase } from './use-cases/find-all-monthly-budgets.use-case';
import { GetMonthlyBudgetSummaryUseCase } from './use-cases/get-monthly-budget-summary.use-case';
import { CreateMonthlyBudgetUseCase } from './use-cases';
import { CreateMonthlyBudgetDto } from './dto/create-monthly-budget.dto';
import { Auth, CurrentUser } from '../auth/decorators';
import { Role } from '../user/types';
import { User } from '../user/entities/user.entity';

@Controller('monthly-budgets')
export class MonthlyBudgetController {
  constructor(
    private readonly findOneMonthlyBudgetUseCase: FindOneMonthlyBudgetUseCase,
    private readonly findAllMonthlyBudgetsUseCase: FindAllMonthlyBudgetsUseCase,
    private readonly createMonthlyBudgetUseCase: CreateMonthlyBudgetUseCase,
    private readonly getMonthlyBudgetSummaryUseCase: GetMonthlyBudgetSummaryUseCase
  ) {}

  @Post()
  @Auth(Role.COUNTER)
  create(@Body() dto: CreateMonthlyBudgetDto, @CurrentUser() user: User) {
    return this.createMonthlyBudgetUseCase.execute(dto, user);
  }

  @Get()
  @Auth(Role.COUNTER)
  findAll() {
    return this.findAllMonthlyBudgetsUseCase.execute();
  }

  @Get(':id')
  @Auth(Role.COUNTER)
  findOne(@Param('id') id: string) {
    return this.findOneMonthlyBudgetUseCase.execute(id);
  }

  @Get(':id/summary')
  @Auth()
  getSummary(@Param('id') id: string) {
    return this.getMonthlyBudgetSummaryUseCase.execute(id);
  }
}
