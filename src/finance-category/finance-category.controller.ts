import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FindOneFinanceCategoryUseCase } from './use-cases/find-one-finance-category.use-case';
import { FindAllFinanceCategoriesUseCase } from './use-cases/find-all-finance-categories.use-case';
import { CreateFinanceCategoryUseCase } from './use-cases';
import { CreateFinanceCategoryDto } from './dto/create-finance-category.dto';
import { Auth, CurrentUser } from '../auth/decorators';
import { Role } from '../user/types';
import { User } from '../user/entities/user.entity';

@Controller('finance-categories')
export class FinanceCategoryController {
  constructor(
    private readonly findOneFinanceCategoryUseCase: FindOneFinanceCategoryUseCase,
    private readonly findAllFinanceCategoriesUseCase: FindAllFinanceCategoriesUseCase,
    private readonly createFinanceCategoryUseCase: CreateFinanceCategoryUseCase
  ) {}

  @Post()
  @Auth(Role.COUNTER)
  create(@Body() dto: CreateFinanceCategoryDto, @CurrentUser() user: User) {
    return this.createFinanceCategoryUseCase.execute(dto, user);
  }

  @Get()
  @Auth(Role.COUNTER)
  findAll() {
    return this.findAllFinanceCategoriesUseCase.execute();
  }

  @Get(':id')
  @Auth(Role.COUNTER)
  findOne(@Param('id') id: string) {
    return this.findOneFinanceCategoryUseCase.execute(id);
  }
}
