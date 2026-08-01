import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResidentialComplex } from './entities/residential-complex.entity';
import { FilterResidentialComplexDto } from './dto/filter-residential-complex.dto';

@Injectable()
export class ResidentialComplexRepository {
  constructor(
    @InjectRepository(ResidentialComplex)
    private readonly repository: Repository<ResidentialComplex>,
  ) {}

  create(data: Partial<ResidentialComplex>): ResidentialComplex {
    return this.repository.create(data);
  }

  save(entity: ResidentialComplex): Promise<ResidentialComplex> {
    return this.repository.save(entity);
  }

  findById(id: string): Promise<ResidentialComplex | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByNameAndAddress(
    name: string,
    address: string,
    excludeId?: string,
  ): Promise<ResidentialComplex | null> {
    const queryBuilder = this.repository
      .createQueryBuilder('residentialComplex')
      .where('residentialComplex.name = :name', { name })
      .andWhere('residentialComplex.address = :address', { address });

    if (excludeId) {
      queryBuilder.andWhere('residentialComplex.id != :excludeId', {
        excludeId,
      });
    }

    return queryBuilder.getOne();
  }

  async paginate(
    filter: FilterResidentialComplexDto,
  ): Promise<[ResidentialComplex[], number]> {
    const { page = 1, limit = 10, name, city, status } = filter;

    const queryBuilder =
      this.repository.createQueryBuilder('residentialComplex');

    if (name) {
      queryBuilder.andWhere('residentialComplex.name ILIKE :name', {
        name: `%${name}%`,
      });
    }

    if (city) {
      queryBuilder.andWhere('residentialComplex.city ILIKE :city', {
        city: `%${city}%`,
      });
    }

    if (status) {
      queryBuilder.andWhere('residentialComplex.status = :status', {
        status,
      });
    }

    queryBuilder
      .orderBy('residentialComplex.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    return queryBuilder.getManyAndCount();
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
