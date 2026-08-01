import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Auth } from '../auth/decorators';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Role } from '../user/types';
import { ApartmentAssignmentService } from './apartment-assignment.service';
import { CreateApartmentAssignmentDto } from './dto/create-apartment-assignment.dto';
import { FilterApartmentAssignmentDto } from './dto/filter-apartment-assignment.dto';
import { FinalizeApartmentAssignmentDto } from './dto/finalize-apartment-assignment.dto';
import { UpdateApartmentAssignmentDto } from './dto/update-apartment-assignment.dto';
import { ApartmentAssignment } from './entities/apartment-assignment.entity';

@ApiTags('Apartment Assignments')
@ApiBearerAuth()
@Controller('apartment-assignments')
export class ApartmentAssignmentController {
  constructor(
    private readonly apartmentAssignmentService: ApartmentAssignmentService,
  ) {}

  @Post()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Crear una asignación de apartamento' })
  @ApiCreatedResponse({ type: ApartmentAssignment })
  create(@Body() createApartmentAssignmentDto: CreateApartmentAssignmentDto) {
    return this.apartmentAssignmentService.create(createApartmentAssignmentDto);
  }

  @Get()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar asignaciones con paginación y filtros' })
  @ApiOkResponse({ type: ApartmentAssignment, isArray: true })
  findAll(@Query() filter: FilterApartmentAssignmentDto) {
    return this.apartmentAssignmentService.findAll(filter);
  }

  @Get('apartment/:apartmentId')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar todas las asignaciones de un apartamento' })
  @ApiOkResponse({ type: ApartmentAssignment, isArray: true })
  findAllByApartment(
    @Param('apartmentId', ParseUUIDPipe) apartmentId: string,
    @Query() pagination: PaginationQueryDto,
  ) {
    return this.apartmentAssignmentService.findAllByApartment(
      apartmentId,
      pagination,
    );
  }

  @Get('user/:userId')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar todos los apartamentos de un usuario' })
  @ApiOkResponse({ type: ApartmentAssignment, isArray: true })
  findAllByUser(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Query() pagination: PaginationQueryDto,
  ) {
    return this.apartmentAssignmentService.findAllByUser(userId, pagination);
  }

  @Get(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Obtener una asignación por id' })
  @ApiOkResponse({ type: ApartmentAssignment })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.apartmentAssignmentService.findOne(id);
  }

  @Patch(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Actualizar una asignación' })
  @ApiOkResponse({ type: ApartmentAssignment })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateApartmentAssignmentDto: UpdateApartmentAssignmentDto,
  ) {
    return this.apartmentAssignmentService.update(
      id,
      updateApartmentAssignmentDto,
    );
  }

  @Patch(':id/finalize')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Finalizar una asignación' })
  @ApiOkResponse({ type: ApartmentAssignment })
  finalize(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() finalizeApartmentAssignmentDto: FinalizeApartmentAssignmentDto,
  ) {
    return this.apartmentAssignmentService.finalize(
      id,
      finalizeApartmentAssignmentDto,
    );
  }

  @Delete(':id')
  @Auth(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar (soft delete) una asignación' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.apartmentAssignmentService.remove(id);
  }
}
