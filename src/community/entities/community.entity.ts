import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('community')
export class Community {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ unique: true })
  nit!: string;

  @Column({ length: 150 })
  address!: string;
  
  @Column({ length: 100 })
  city!: string;

  @Column({ length: 100 })
  department!: string;

  @Column({ length: 10 })
  zipCode!: string;

  @Column({ length: 20 })
  phone!: string;

  @Column({ length: 100 })
  email!: string;

  @Column({ length: 255 })
  logo!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}