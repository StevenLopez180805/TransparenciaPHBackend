import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Unique,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { MonthlyBudget } from '../../monthly-budget/entities/monthly-budget.entity';

@Entity('finance_categories')
@Unique(['name', 'monthlyBudget'])
export class FinanceCategory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ type: 'text' })
  description!: string;

  @ManyToOne(() => MonthlyBudget, { eager: true })
  @JoinColumn({ name: 'budgetId' })
  monthlyBudget!: MonthlyBudget;

  @ManyToOne(() => User, { eager: true })
  createdBy!: User;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
