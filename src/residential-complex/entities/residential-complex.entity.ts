import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Tower } from '../../tower/entities/tower.entity';
import { ResidentialComplexStatus } from '../enums/residential-complex-status.enum';

// Futuras relaciones (aún no implementadas): Apartment,
// ApartmentResident, AdministrationFee, Payment, Expense, ExtraIncome.
@Entity('residential_complexes')
@Index(['name', 'address'])
export class ResidentialComplex {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ maxLength: 150 })
  @Column({ length: 150 })
  name!: string;

  @ApiPropertyOptional({ maxLength: 30 })
  @Column({ length: 30, nullable: true })
  nit!: string | null;

  @ApiProperty({ maxLength: 255 })
  @Column({ length: 255 })
  address!: string;

  @ApiProperty({ maxLength: 100 })
  @Column({ length: 100 })
  city!: string;

  @ApiProperty({ maxLength: 100 })
  @Column({ length: 100 })
  state!: string;

  @ApiPropertyOptional({ maxLength: 20 })
  @Column({ name: 'postal_code', length: 20, nullable: true })
  postalCode!: string | null;

  @ApiProperty({ maxLength: 20 })
  @Column({ length: 20 })
  phone!: string;

  @ApiProperty({ maxLength: 150 })
  @Column({ length: 150 })
  email!: string;

  @ApiPropertyOptional({ maxLength: 255 })
  @Column({ name: 'logo_url', length: 255, nullable: true })
  logoUrl!: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiProperty({ enum: ResidentialComplexStatus })
  @Column({
    type: 'enum',
    enum: ResidentialComplexStatus,
    default: ResidentialComplexStatus.ACTIVE,
  })
  status!: ResidentialComplexStatus;

  @OneToMany(() => Tower, (tower) => tower.residentialComplex)
  towers?: Tower[];

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @ApiPropertyOptional()
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null;
}
