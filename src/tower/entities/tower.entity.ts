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
import { Apartment } from '../../apartment/entities/apartment.entity';
import { ResidentialComplex } from '../../residential-complex/entities/residential-complex.entity';
import { TowerStatus } from '../enums/tower-status.enum';

@Entity('towers')
@Index(['name', 'residentialComplexId'])
export class Tower {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ maxLength: 100 })
  @Column({ length: 100 })
  name!: string;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiPropertyOptional()
  @Column({ name: 'floor_count', type: 'int', nullable: true })
  floorCount!: number | null;

  @ApiProperty({ enum: TowerStatus })
  @Column({
    type: 'enum',
    enum: TowerStatus,
    default: TowerStatus.ACTIVE,
  })
  status!: TowerStatus;

  @ApiProperty({ format: 'uuid' })
  @Column({ name: 'residential_complex_id', type: 'uuid' })
  residentialComplexId!: string;

  @ManyToOne(
    () => ResidentialComplex,
    (residentialComplex) => residentialComplex.towers,
    {
      nullable: false,
    },
  )
  @JoinColumn({ name: 'residential_complex_id' })
  residentialComplex!: ResidentialComplex;

  @OneToMany(() => Apartment, (apartment) => apartment.tower)
  apartments?: Apartment[];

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
