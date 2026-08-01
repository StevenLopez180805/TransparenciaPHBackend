import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { ResidentialComplexStatus } from '../enums/residential-complex-status.enum';

export class UpdateResidentialComplexStatusDto {
  @ApiProperty({ enum: ResidentialComplexStatus })
  @IsEnum(ResidentialComplexStatus)
  status!: ResidentialComplexStatus;
}
