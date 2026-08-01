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
import { Role } from '../user/types';
import { CreateResidentialComplexDto } from './dto/create-residential-complex.dto';
import { FilterResidentialComplexDto } from './dto/filter-residential-complex.dto';
import { UpdateResidentialComplexStatusDto } from './dto/update-residential-complex-status.dto';
import { UpdateResidentialComplexDto } from './dto/update-residential-complex.dto';
import { ResidentialComplex } from './entities/residential-complex.entity';
import { ResidentialComplexService } from './residential-complex.service';

@ApiTags('Residential Complexes')
@ApiBearerAuth()
@Controller('residential-complexs')
export class ResidentialComplexController {
  constructor(
    private readonly residentialComplexService: ResidentialComplexService,
  ) {}

  @Post()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Crear un conjunto residencial' })
  @ApiCreatedResponse({ type: ResidentialComplex })
  create(@Body() createResidentialComplexDto: CreateResidentialComplexDto) {
    return this.residentialComplexService.create(createResidentialComplexDto);
  }

  @Get()
  @Auth(Role.ADMIN)
  @ApiOperation({
    summary: 'Listar conjuntos residenciales con paginación y filtros',
  })
  @ApiOkResponse({ type: ResidentialComplex, isArray: true })
  findAll(@Query() filter: FilterResidentialComplexDto) {
    return this.residentialComplexService.findAll(filter);
  }

  @Get(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Obtener un conjunto residencial por id' })
  @ApiOkResponse({ type: ResidentialComplex })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.residentialComplexService.findOne(id);
  }

  @Patch(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Actualizar un conjunto residencial' })
  @ApiOkResponse({ type: ResidentialComplex })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateResidentialComplexDto: UpdateResidentialComplexDto,
  ) {
    return this.residentialComplexService.update(
      id,
      updateResidentialComplexDto,
    );
  }

  @Patch(':id/status')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Cambiar el estado de un conjunto residencial' })
  @ApiOkResponse({ type: ResidentialComplex })
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body()
    updateResidentialComplexStatusDto: UpdateResidentialComplexStatusDto,
  ) {
    return this.residentialComplexService.updateStatus(
      id,
      updateResidentialComplexStatusDto,
    );
  }

  @Delete(':id')
  @Auth(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar (soft delete) un conjunto residencial' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.residentialComplexService.remove(id);
  }
}
