import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { FinanceCategory } from '../../finance-category/entities/finance-category.entity';
import { MonthlyBudget } from '../../monthly-budget/entities/monthly-budget.entity';
import { MovementType } from '../types';

@Entity('movements')
export class Movement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'enum', enum: MovementType })
  type!: MovementType;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount!: number;

  @Column({ type: 'date' })
  date!: Date;

  @Column({ type: 'text' })
  description!: string;

  @ManyToOne(() => FinanceCategory, { eager: true })
  @JoinColumn({ name: 'categoryId' })
  category!: FinanceCategory;

  @ManyToOne(() => MonthlyBudget, { eager: true })
  @JoinColumn({ name: 'budgetId' })
  budget!: MonthlyBudget;
  // Derived from category.monthlyBudget in CreateMovementUseCase — not settable directly.

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'registeredById' })
  registeredBy!: User;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
