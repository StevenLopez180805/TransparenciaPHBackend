import { InjectRepository } from "@nestjs/typeorm";
import { FinanceCategory } from "../entities/finance-category.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindOneFinanceCategoryUseCase {
  constructor(
    @InjectRepository(FinanceCategory)
    private readonly financeCategoryRepository: Repository<FinanceCategory>,
  ) { }

  public execute(id: string) {
    return this.financeCategoryRepository.findOneOrFail({ where: { id } });
  }
}
