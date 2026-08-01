import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApartmentModule } from '../apartment/apartment.module';
import { UserModule } from '../user/user.module';
import { ApartmentAssignmentController } from './apartment-assignment.controller';
import { ApartmentAssignmentRepository } from './apartment-assignment.repository';
import { ApartmentAssignmentService } from './apartment-assignment.service';
import { ApartmentAssignment } from './entities/apartment-assignment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApartmentAssignment]),
    ApartmentModule,
    UserModule,
  ],
  controllers: [ApartmentAssignmentController],
  providers: [ApartmentAssignmentService, ApartmentAssignmentRepository],
  exports: [ApartmentAssignmentService],
})
export class ApartmentAssignmentModule {}
