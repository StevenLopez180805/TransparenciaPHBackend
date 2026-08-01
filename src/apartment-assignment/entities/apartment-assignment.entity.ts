import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Apartment } from '../../apartment/entities/apartment.entity';
import { User } from '../../user/entities/user.entity';
import { ApartmentAssignmentStatus } from '../enums/apartment-assignment-status.enum';
import { ApartmentRelationshipType } from '../enums/apartment-relationship-type.enum';

@Entity('apartment_assignments')
@Index(['apartmentId'])
@Index(['userId'])
export class ApartmentAssignment {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ name: 'apartment_id', type: 'uuid' })
  apartmentId!: string;

  @ManyToOne(() => Apartment, (apartment) => apartment.assignments, {
    nullable: false,
  })
  @JoinColumn({ name: 'apartment_id' })
  apartment!: Apartment;

  @ApiProperty({ format: 'uuid' })
  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @ManyToOne(() => User, (user) => user.assignments, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ApiProperty({ enum: ApartmentRelationshipType })
  @Column({
    name: 'relationship_type',
    type: 'enum',
    enum: ApartmentRelationshipType,
  })
  relationshipType!: ApartmentRelationshipType;

  @ApiProperty({
    description: 'Indica si es el usuario principal del apartamento',
  })
  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary!: boolean;

  @ApiProperty({ type: String, format: 'date' })
  @Column({ name: 'start_date', type: 'date' })
  startDate!: string;

  @ApiPropertyOptional({ type: String, format: 'date' })
  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate!: string | null;

  @ApiProperty({ enum: ApartmentAssignmentStatus })
  @Column({
    type: 'enum',
    enum: ApartmentAssignmentStatus,
    default: ApartmentAssignmentStatus.ACTIVE,
  })
  status!: ApartmentAssignmentStatus;

  @ApiPropertyOptional({ maxLength: 500 })
  @Column({ type: 'varchar', length: 500, nullable: true })
  notes!: string | null;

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
