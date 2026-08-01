import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TowerModule } from '../tower/tower.module';
import { ApartmentController } from './apartment.controller';
import { ApartmentRepository } from './apartment.repository';
import { ApartmentService } from './apartment.service';
import { Apartment } from './entities/apartment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Apartment]), TowerModule],
  controllers: [ApartmentController],
  providers: [ApartmentService, ApartmentRepository],
  exports: [ApartmentService],
})
export class ApartmentModule {}
