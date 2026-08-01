import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
import { TowerService } from '../tower/tower.service';
import { ApartmentRepository } from './apartment.repository';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { FilterApartmentDto } from './dto/filter-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';
import { Apartment } from './entities/apartment.entity';
import { ApartmentStatus } from './enums/apartment-status.enum';

@Injectable()
export class ApartmentService {
  constructor(
    private readonly apartmentRepository: ApartmentRepository,
    private readonly towerService: TowerService,
  ) {}

  async create(dto: CreateApartmentDto): Promise<Apartment> {
    await this.towerService.findOne(dto.towerId);
    await this.ensureNumberIsUniqueInTower(dto.number, dto.towerId);

    const apartment = this.apartmentRepository.create({
      ...dto,
      status: ApartmentStatus.ACTIVE,
    });

    return this.apartmentRepository.save(apartment);
  }

  async findAll(
    filter: FilterApartmentDto,
  ): Promise<PaginatedResultDto<Apartment>> {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 10;

    const [data, totalItems] = await this.apartmentRepository.paginate(filter);

    return new PaginatedResultDto(data, totalItems, page, limit);
  }

  async findAllByTower(
    towerId: string,
    pagination: { page?: number; limit?: number },
  ): Promise<PaginatedResultDto<Apartment>> {
    await this.towerService.findOne(towerId);

    return this.findAll({ ...pagination, towerId });
  }

  async findOne(id: string): Promise<Apartment> {
    const apartment = await this.apartmentRepository.findById(id);

    if (!apartment) {
      throw new NotFoundException(`Apartment with id ${id} not found`);
    }

    return apartment;
  }

  async update(id: string, dto: UpdateApartmentDto): Promise<Apartment> {
    const apartment = await this.findOne(id);

    const number = dto.number ?? apartment.number;
    const towerId = dto.towerId ?? apartment.towerId;

    if (dto.towerId !== undefined) {
      await this.towerService.findOne(dto.towerId);
    }

    if (dto.number !== undefined || dto.towerId !== undefined) {
      await this.ensureNumberIsUniqueInTower(number, towerId, id);
    }

    Object.assign(apartment, dto);

    return this.apartmentRepository.save(apartment);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.apartmentRepository.softDelete(id);
  }

  private async ensureNumberIsUniqueInTower(
    number: string,
    towerId: string,
    excludeId?: string,
  ): Promise<void> {
    const existing = await this.apartmentRepository.findByNumberAndTower(
      number,
      towerId,
      excludeId,
    );

    if (existing) {
      throw new ConflictException(
        'An apartment with the same number already exists in this tower',
      );
    }
  }
}
