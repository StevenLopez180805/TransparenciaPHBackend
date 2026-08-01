import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilterApartmentAssignmentDto } from './dto/filter-apartment-assignment.dto';
import { ApartmentAssignment } from './entities/apartment-assignment.entity';
import { ApartmentAssignmentStatus } from './enums/apartment-assignment-status.enum';

@Injectable()
export class ApartmentAssignmentRepository {
  constructor(
    @InjectRepository(ApartmentAssignment)
    private readonly repository: Repository<ApartmentAssignment>,
  ) {}

  create(data: Partial<ApartmentAssignment>): ApartmentAssignment {
    return this.repository.create(data);
  }

  save(entity: ApartmentAssignment): Promise<ApartmentAssignment> {
    return this.repository.save(entity);
  }

  findById(id: string): Promise<ApartmentAssignment | null> {
    return this.repository.findOne({ where: { id } });
  }

  findActiveByApartmentAndUser(
    apartmentId: string,
    userId: string,
    excludeId?: string,
  ): Promise<ApartmentAssignment | null> {
    const queryBuilder = this.repository
      .createQueryBuilder('assignment')
      .where('assignment.apartmentId = :apartmentId', { apartmentId })
      .andWhere('assignment.userId = :userId', { userId })
      .andWhere('assignment.status = :status', {
        status: ApartmentAssignmentStatus.ACTIVE,
      });

    if (excludeId) {
      queryBuilder.andWhere('assignment.id != :excludeId', { excludeId });
    }

    return queryBuilder.getOne();
  }

  findActivePrimaryByApartment(
    apartmentId: string,
    excludeId?: string,
  ): Promise<ApartmentAssignment | null> {
    const queryBuilder = this.repository
      .createQueryBuilder('assignment')
      .where('assignment.apartmentId = :apartmentId', { apartmentId })
      .andWhere('assignment.isPrimary = true')
      .andWhere('assignment.status = :status', {
        status: ApartmentAssignmentStatus.ACTIVE,
      });

    if (excludeId) {
      queryBuilder.andWhere('assignment.id != :excludeId', { excludeId });
    }

    return queryBuilder.getOne();
  }

  async paginate(
    filter: FilterApartmentAssignmentDto,
  ): Promise<[ApartmentAssignment[], number]> {
    const {
      page = 1,
      limit = 10,
      apartmentId,
      userId,
      relationshipType,
      status,
    } = filter;

    const queryBuilder = this.repository.createQueryBuilder('assignment');

    if (apartmentId) {
      queryBuilder.andWhere('assignment.apartmentId = :apartmentId', {
        apartmentId,
      });
    }

    if (userId) {
      queryBuilder.andWhere('assignment.userId = :userId', { userId });
    }

    if (relationshipType) {
      queryBuilder.andWhere('assignment.relationshipType = :relationshipType', {
        relationshipType,
      });
    }

    if (status) {
      queryBuilder.andWhere('assignment.status = :status', { status });
    }

    queryBuilder
      .orderBy('assignment.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    return queryBuilder.getManyAndCount();
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
