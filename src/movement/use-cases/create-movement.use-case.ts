import { InjectRepository } from "@nestjs/typeorm";
import { Movement } from "../entities/movement.entity";
import { Repository } from "typeorm";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateMovementDto } from "../dto/create-movement.dto";
import { User } from "../../user/entities/user.entity";
import { FinanceCategory } from "../../finance-category/entities/finance-category.entity";

@Injectable()
export class CreateMovementUseCase {
  constructor(
    @InjectRepository(Movement)
    private readonly movementRepository: Repository<Movement>,
    @InjectRepository(FinanceCategory)
    private readonly financeCategoryRepository: Repository<FinanceCategory>,
  ) { }

  public async execute(createMovementDto: CreateMovementDto, registeredBy: User) {
    const category = await this.financeCategoryRepository.findOneBy({
      id: createMovementDto.categoryId,
    });
    if (!category) {
      throw new NotFoundException('Finance category not found');
    }

    const movement = this.movementRepository.create({
      type: createMovementDto.type,
      amount: createMovementDto.amount,
      date: new Date(createMovementDto.date),
      description: createMovementDto.description,
      category,
      budget: category.monthlyBudget,
      registeredBy,
    });
    return this.movementRepository.save(movement);
  }
}
