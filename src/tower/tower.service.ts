import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
import { ResidentialComplexService } from '../residential-complex/residential-complex.service';
import { CreateTowerDto } from './dto/create-tower.dto';
import { FilterTowerDto } from './dto/filter-tower.dto';
import { UpdateTowerDto } from './dto/update-tower.dto';
import { Tower } from './entities/tower.entity';
import { TowerStatus } from './enums/tower-status.enum';
import { TowerRepository } from './tower.repository';

@Injectable()
export class TowerService {
  constructor(
    private readonly towerRepository: TowerRepository,
    private readonly residentialComplexService: ResidentialComplexService,
  ) {}

  async create(dto: CreateTowerDto): Promise<Tower> {
    await this.residentialComplexService.findOne(dto.residentialComplexId);
    await this.ensureNameIsUniqueInComplex(dto.name, dto.residentialComplexId);

    const tower = this.towerRepository.create({
      ...dto,
      status: TowerStatus.ACTIVE,
    });

    return this.towerRepository.save(tower);
  }

  async findAll(filter: FilterTowerDto): Promise<PaginatedResultDto<Tower>> {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 10;

    const [data, totalItems] = await this.towerRepository.paginate(filter);

    return new PaginatedResultDto(data, totalItems, page, limit);
  }

  async findAllByResidentialComplex(
    residentialComplexId: string,
    pagination: { page?: number; limit?: number },
  ): Promise<PaginatedResultDto<Tower>> {
    await this.residentialComplexService.findOne(residentialComplexId);

    return this.findAll({ ...pagination, residentialComplexId });
  }

  async findOne(id: string): Promise<Tower> {
    const tower = await this.towerRepository.findById(id);

    if (!tower) {
      throw new NotFoundException(`Tower with id ${id} not found`);
    }

    return tower;
  }

  async update(id: string, dto: UpdateTowerDto): Promise<Tower> {
    const tower = await this.findOne(id);

    const name = dto.name ?? tower.name;
    const residentialComplexId =
      dto.residentialComplexId ?? tower.residentialComplexId;

    if (dto.residentialComplexId !== undefined) {
      await this.residentialComplexService.findOne(dto.residentialComplexId);
    }

    if (dto.name !== undefined || dto.residentialComplexId !== undefined) {
      await this.ensureNameIsUniqueInComplex(name, residentialComplexId, id);
    }

    Object.assign(tower, dto);

    return this.towerRepository.save(tower);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.towerRepository.softDelete(id);
  }

  private async ensureNameIsUniqueInComplex(
    name: string,
    residentialComplexId: string,
    excludeId?: string,
  ): Promise<void> {
    const existing = await this.towerRepository.findByNameAndResidentialComplex(
      name,
      residentialComplexId,
      excludeId,
    );

    if (existing) {
      throw new ConflictException(
        'A tower with the same name already exists in this residential complex',
      );
    }
  }
}
