import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Apartment } from './entities/apartment.entity';
import { FilterApartmentDto } from './dto/filter-apartment.dto';

@Injectable()
export class ApartmentRepository {
  constructor(
    @InjectRepository(Apartment)
    private readonly repository: Repository<Apartment>,
  ) {}

  create(data: Partial<Apartment>): Apartment {
    return this.repository.create(data);
  }

  save(entity: Apartment): Promise<Apartment> {
    return this.repository.save(entity);
  }

  findById(id: string): Promise<Apartment | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByNumberAndTower(
    number: string,
    towerId: string,
    excludeId?: string,
  ): Promise<Apartment | null> {
    const queryBuilder = this.repository
      .createQueryBuilder('apartment')
      .where('apartment.number = :number', { number })
      .andWhere('apartment.towerId = :towerId', { towerId });

    if (excludeId) {
      queryBuilder.andWhere('apartment.id != :excludeId', { excludeId });
    }

    return queryBuilder.getOne();
  }

  async paginate(filter: FilterApartmentDto): Promise<[Apartment[], number]> {
    const { page = 1, limit = 10, number, towerId, status } = filter;

    const queryBuilder = this.repository.createQueryBuilder('apartment');

    if (number) {
      queryBuilder.andWhere('apartment.number ILIKE :number', {
        number: `%${number}%`,
      });
    }

    if (towerId) {
      queryBuilder.andWhere('apartment.towerId = :towerId', { towerId });
    }

    if (status) {
      queryBuilder.andWhere('apartment.status = :status', { status });
    }

    queryBuilder
      .orderBy('apartment.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    return queryBuilder.getManyAndCount();
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
