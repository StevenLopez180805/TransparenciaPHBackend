import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ApartmentAssignment } from '../../apartment-assignment/entities/apartment-assignment.entity';
import { DecimalTransformer } from '../../common/transformers/decimal.transformer';
import { Tower } from '../../tower/entities/tower.entity';
import { ApartmentStatus } from '../enums/apartment-status.enum';

// Futura relación (aún no implementada): AdministrationFee (ManyToOne
// hacia Apartment).
@Entity('apartments')
@Index(['number', 'towerId'])
export class Apartment {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ maxLength: 20, example: 'A-301' })
  @Column({ length: 20 })
  number!: string;

  @ApiProperty({ minimum: 1 })
  @Column({ type: 'int' })
  floor!: number;

  @ApiPropertyOptional({ description: 'Coeficiente de copropiedad' })
  @Column({
    type: 'decimal',
    precision: 8,
    scale: 4,
    nullable: true,
    transformer: new DecimalTransformer(),
  })
  coefficient!: number | null;

  @ApiPropertyOptional({
    description: 'Cuota de administración específica para este apartamento',
  })
  @Column({
    name: 'administration_fee',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: true,
    transformer: new DecimalTransformer(),
  })
  administrationFee!: number | null;

  @ApiProperty({ enum: ApartmentStatus })
  @Column({
    type: 'enum',
    enum: ApartmentStatus,
    default: ApartmentStatus.ACTIVE,
  })
  status!: ApartmentStatus;

  @ApiProperty({ format: 'uuid' })
  @Column({ name: 'tower_id', type: 'uuid' })
  towerId!: string;

  @ManyToOne(() => Tower, (tower) => tower.apartments, { nullable: false })
  @JoinColumn({ name: 'tower_id' })
  tower!: Tower;

  @OneToMany(() => ApartmentAssignment, (assignment) => assignment.apartment)
  assignments?: ApartmentAssignment[];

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
