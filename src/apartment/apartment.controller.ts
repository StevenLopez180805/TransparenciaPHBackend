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
import { ApartmentService } from './apartment.service';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { FilterApartmentDto } from './dto/filter-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';
import { Apartment } from './entities/apartment.entity';

@ApiTags('Apartments')
@ApiBearerAuth()
@Controller('apartments')
export class ApartmentController {
  constructor(private readonly apartmentService: ApartmentService) {}

  @Post()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Crear un apartamento' })
  @ApiCreatedResponse({ type: Apartment })
  create(@Body() createApartmentDto: CreateApartmentDto) {
    return this.apartmentService.create(createApartmentDto);
  }

  @Get()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar apartamentos con paginación y filtros' })
  @ApiOkResponse({ type: Apartment, isArray: true })
  findAll(@Query() filter: FilterApartmentDto) {
    return this.apartmentService.findAll(filter);
  }

  @Get('tower/:towerId')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar todos los apartamentos de una torre' })
  @ApiOkResponse({ type: Apartment, isArray: true })
  findAllByTower(
    @Param('towerId', ParseUUIDPipe) towerId: string,
    @Query() pagination: PaginationQueryDto,
  ) {
    return this.apartmentService.findAllByTower(towerId, pagination);
  }

  @Get(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Obtener un apartamento por id' })
  @ApiOkResponse({ type: Apartment })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.apartmentService.findOne(id);
  }

  @Patch(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Actualizar un apartamento' })
  @ApiOkResponse({ type: Apartment })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateApartmentDto: UpdateApartmentDto,
  ) {
    return this.apartmentService.update(id, updateApartmentDto);
  }

  @Delete(':id')
  @Auth(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar (soft delete) un apartamento' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.apartmentService.remove(id);
  }
}
