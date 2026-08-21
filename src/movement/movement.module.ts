import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movement } from './entities/movement.entity';
import { FinanceCategory } from '../finance-category/entities/finance-category.entity';
import { MovementController } from './movement.controller';
import {
  CreateMovementUseCase,
  FindAllMovementsUseCase,
  FindOneMovementUseCase,
} from "./use-cases";

@Module({
  imports: [
    TypeOrmModule.forFeature([Movement, FinanceCategory]),
  ],
  providers: [
    CreateMovementUseCase,
    FindAllMovementsUseCase,
    FindOneMovementUseCase,
  ],
  controllers: [MovementController],
})
export class MovementModule {}
