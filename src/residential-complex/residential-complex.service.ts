import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
import { CreateResidentialComplexDto } from './dto/create-residential-complex.dto';
import { FilterResidentialComplexDto } from './dto/filter-residential-complex.dto';
import { UpdateResidentialComplexStatusDto } from './dto/update-residential-complex-status.dto';
import { UpdateResidentialComplexDto } from './dto/update-residential-complex.dto';
import { ResidentialComplex } from './entities/residential-complex.entity';
import { ResidentialComplexStatus } from './enums/residential-complex-status.enum';
import { ResidentialComplexRepository } from './residential-complex.repository';

@Injectable()
export class ResidentialComplexService {
  constructor(
    private readonly residentialComplexRepository: ResidentialComplexRepository,
  ) {}

  async create(dto: CreateResidentialComplexDto): Promise<ResidentialComplex> {
    await this.ensureNameAndAddressAreUnique(dto.name, dto.address);

    const residentialComplex = this.residentialComplexRepository.create({
      ...dto,
      status: ResidentialComplexStatus.ACTIVE,
    });

    return this.residentialComplexRepository.save(residentialComplex);
  }

  async findAll(
    filter: FilterResidentialComplexDto,
  ): Promise<PaginatedResultDto<ResidentialComplex>> {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 10;

    const [data, totalItems] =
      await this.residentialComplexRepository.paginate(filter);

    return new PaginatedResultDto(data, totalItems, page, limit);
  }

  async findOne(id: string): Promise<ResidentialComplex> {
    const residentialComplex =
      await this.residentialComplexRepository.findById(id);

    if (!residentialComplex) {
      throw new NotFoundException(
        `Residential complex with id ${id} not found`,
      );
    }

    return residentialComplex;
  }

  async update(
    id: string,
    dto: UpdateResidentialComplexDto,
  ): Promise<ResidentialComplex> {
    const residentialComplex = await this.findOne(id);

    const name = dto.name ?? residentialComplex.name;
    const address = dto.address ?? residentialComplex.address;

    if (dto.name !== undefined || dto.address !== undefined) {
      await this.ensureNameAndAddressAreUnique(name, address, id);
    }

    Object.assign(residentialComplex, dto);

    return this.residentialComplexRepository.save(residentialComplex);
  }

  async updateStatus(
    id: string,
    dto: UpdateResidentialComplexStatusDto,
  ): Promise<ResidentialComplex> {
    const residentialComplex = await this.findOne(id);

    residentialComplex.status = dto.status;

    return this.residentialComplexRepository.save(residentialComplex);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.residentialComplexRepository.softDelete(id);
  }

  private async ensureNameAndAddressAreUnique(
    name: string,
    address: string,
    excludeId?: string,
  ): Promise<void> {
    const existing =
      await this.residentialComplexRepository.findByNameAndAddress(
        name,
        address,
        excludeId,
      );

    if (existing) {
      throw new ConflictException(
        'A residential complex with the same name and address already exists',
      );
    }
  }
}
