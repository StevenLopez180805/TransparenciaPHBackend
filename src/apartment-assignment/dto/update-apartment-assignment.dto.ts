import { PartialType } from '@nestjs/swagger';
import { CreateApartmentAssignmentDto } from './create-apartment-assignment.dto';

export class UpdateApartmentAssignmentDto extends PartialType(
  CreateApartmentAssignmentDto,
) {}
