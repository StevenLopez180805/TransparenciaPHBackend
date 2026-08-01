import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilterTowerDto } from './dto/filter-tower.dto';
import { Tower } from './entities/tower.entity';

@Injectable()
export class TowerRepository {
  constructor(
    @InjectRepository(Tower)
    private readonly repository: Repository<Tower>,
  ) {}

  create(data: Partial<Tower>): Tower {
    return this.repository.create(data);
  }

  save(entity: Tower): Promise<Tower> {
    return this.repository.save(entity);
  }

  findById(id: string): Promise<Tower | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByNameAndResidentialComplex(
    name: string,
    residentialComplexId: string,
    excludeId?: string,
  ): Promise<Tower | null> {
    const queryBuilder = this.repository
      .createQueryBuilder('tower')
      .where('tower.name = :name', { name })
      .andWhere('tower.residentialComplexId = :residentialComplexId', {
        residentialComplexId,
      });

    if (excludeId) {
      queryBuilder.andWhere('tower.id != :excludeId', { excludeId });
    }

    return queryBuilder.getOne();
  }

  async paginate(filter: FilterTowerDto): Promise<[Tower[], number]> {
    const { page = 1, limit = 10, name, status, residentialComplexId } = filter;

    const queryBuilder = this.repository.createQueryBuilder('tower');

    if (name) {
      queryBuilder.andWhere('tower.name ILIKE :name', { name: `%${name}%` });
    }

    if (status) {
      queryBuilder.andWhere('tower.status = :status', { status });
    }

    if (residentialComplexId) {
      queryBuilder.andWhere(
        'tower.residentialComplexId = :residentialComplexId',
        { residentialComplexId },
      );
    }

    queryBuilder
      .orderBy('tower.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    return queryBuilder.getManyAndCount();
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
