import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityNotFoundError } from 'typeorm';
import { ApartmentService } from '../apartment/apartment.service';
import { PaginatedResultDto } from '../common/dto/paginated-result.dto';
import { FindOneUserUseCase } from '../user/use-cases';
import { ApartmentAssignmentRepository } from './apartment-assignment.repository';
import { CreateApartmentAssignmentDto } from './dto/create-apartment-assignment.dto';
import { FilterApartmentAssignmentDto } from './dto/filter-apartment-assignment.dto';
import { FinalizeApartmentAssignmentDto } from './dto/finalize-apartment-assignment.dto';
import { UpdateApartmentAssignmentDto } from './dto/update-apartment-assignment.dto';
import { ApartmentAssignment } from './entities/apartment-assignment.entity';
import { ApartmentAssignmentStatus } from './enums/apartment-assignment-status.enum';

@Injectable()
export class ApartmentAssignmentService {
  constructor(
    private readonly apartmentAssignmentRepository: ApartmentAssignmentRepository,
    private readonly apartmentService: ApartmentService,
    private readonly findOneUserUseCase: FindOneUserUseCase,
  ) {}

  async create(
    dto: CreateApartmentAssignmentDto,
  ): Promise<ApartmentAssignment> {
    await this.ensureApartmentExists(dto.apartmentId);
    await this.ensureUserExists(dto.userId);
    this.ensureDateRangeIsValid(dto.startDate, dto.endDate);

    await this.ensureNoActiveDuplicate(dto.apartmentId, dto.userId);

    if (dto.isPrimary) {
      await this.ensurePrimaryIsUniqueInApartment(dto.apartmentId);
    }

    const assignment = this.apartmentAssignmentRepository.create({
      ...dto,
      isPrimary: dto.isPrimary ?? false,
      status: ApartmentAssignmentStatus.ACTIVE,
    });

    return this.apartmentAssignmentRepository.save(assignment);
  }

  async findAll(
    filter: FilterApartmentAssignmentDto,
  ): Promise<PaginatedResultDto<ApartmentAssignment>> {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 10;

    const [data, totalItems] =
      await this.apartmentAssignmentRepository.paginate(filter);

    return new PaginatedResultDto(data, totalItems, page, limit);
  }

  async findAllByApartment(
    apartmentId: string,
    pagination: { page?: number; limit?: number },
  ): Promise<PaginatedResultDto<ApartmentAssignment>> {
    await this.ensureApartmentExists(apartmentId);

    return this.findAll({ ...pagination, apartmentId });
  }

  async findAllByUser(
    userId: string,
    pagination: { page?: number; limit?: number },
  ): Promise<PaginatedResultDto<ApartmentAssignment>> {
    await this.ensureUserExists(userId);

    return this.findAll({ ...pagination, userId });
  }

  async findOne(id: string): Promise<ApartmentAssignment> {
    const assignment = await this.apartmentAssignmentRepository.findById(id);

    if (!assignment) {
      throw new NotFoundException(
        `Apartment assignment with id ${id} not found`,
      );
    }

    return assignment;
  }

  async update(
    id: string,
    dto: UpdateApartmentAssignmentDto,
  ): Promise<ApartmentAssignment> {
    const assignment = await this.findOne(id);

    if (dto.apartmentId !== undefined) {
      await this.ensureApartmentExists(dto.apartmentId);
    }

    if (dto.userId !== undefined) {
      await this.ensureUserExists(dto.userId);
    }

    const apartmentId = dto.apartmentId ?? assignment.apartmentId;
    const userId = dto.userId ?? assignment.userId;
    const startDate = dto.startDate ?? assignment.startDate;
    const endDate = dto.endDate ?? assignment.endDate;

    this.ensureDateRangeIsValid(startDate, endDate ?? undefined);

    if (
      assignment.status === ApartmentAssignmentStatus.ACTIVE &&
      (dto.apartmentId !== undefined || dto.userId !== undefined)
    ) {
      await this.ensureNoActiveDuplicate(apartmentId, userId, id);
    }

    if (
      dto.isPrimary === true &&
      assignment.status === ApartmentAssignmentStatus.ACTIVE
    ) {
      await this.ensurePrimaryIsUniqueInApartment(apartmentId, id);
    }

    Object.assign(assignment, dto);

    return this.apartmentAssignmentRepository.save(assignment);
  }

  async finalize(
    id: string,
    dto: FinalizeApartmentAssignmentDto,
  ): Promise<ApartmentAssignment> {
    const assignment = await this.findOne(id);

    if (assignment.status === ApartmentAssignmentStatus.FINALIZED) {
      throw new ConflictException('This assignment is already finalized');
    }

    const endDate = dto.endDate ?? new Date().toISOString().slice(0, 10);
    this.ensureDateRangeIsValid(assignment.startDate, endDate);

    assignment.endDate = endDate;
    assignment.status = ApartmentAssignmentStatus.FINALIZED;

    return this.apartmentAssignmentRepository.save(assignment);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.apartmentAssignmentRepository.softDelete(id);
  }

  private async ensureApartmentExists(apartmentId: string): Promise<void> {
    await this.apartmentService.findOne(apartmentId);
  }

  private async ensureUserExists(userId: string): Promise<void> {
    try {
      await this.findOneUserUseCase.execute(userId);
    } catch (error) {
      if (error instanceof EntityNotFoundError) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }
      throw error;
    }
  }

  private ensureDateRangeIsValid(startDate: string, endDate?: string): void {
    if (endDate && new Date(endDate) <= new Date(startDate)) {
      throw new BadRequestException('endDate must be greater than startDate');
    }
  }

  private async ensureNoActiveDuplicate(
    apartmentId: string,
    userId: string,
    excludeId?: string,
  ): Promise<void> {
    const existing =
      await this.apartmentAssignmentRepository.findActiveByApartmentAndUser(
        apartmentId,
        userId,
        excludeId,
      );

    if (existing) {
      throw new ConflictException(
        'This user already has an active assignment for this apartment',
      );
    }
  }

  private async ensurePrimaryIsUniqueInApartment(
    apartmentId: string,
    excludeId?: string,
  ): Promise<void> {
    const existing =
      await this.apartmentAssignmentRepository.findActivePrimaryByApartment(
        apartmentId,
        excludeId,
      );

    if (existing) {
      throw new ConflictException(
        'This apartment already has a primary user assigned',
      );
    }
  }
}
