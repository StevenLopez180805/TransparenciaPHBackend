import { InjectRepository } from "@nestjs/typeorm";
import { FinanceCategory } from "../entities/finance-category.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindAllFinanceCategoriesUseCase {
  constructor(
    @InjectRepository(FinanceCategory)
    private readonly financeCategoryRepository: Repository<FinanceCategory>,
  ) { }

  public execute() {
    return this.financeCategoryRepository.find({
      order: { name: 'ASC' },
    });
  }
}
