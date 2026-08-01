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
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateTowerDto } from './dto/create-tower.dto';
import { FilterTowerDto } from './dto/filter-tower.dto';
import { UpdateTowerDto } from './dto/update-tower.dto';
import { Tower } from './entities/tower.entity';
import { TowerService } from './tower.service';

@ApiTags('Towers')
@ApiBearerAuth()
@Controller('towers')
export class TowerController {
  constructor(private readonly towerService: TowerService) {}

  @Post()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Crear una torre' })
  @ApiCreatedResponse({ type: Tower })
  create(@Body() createTowerDto: CreateTowerDto) {
    return this.towerService.create(createTowerDto);
  }

  @Get()
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Listar torres con paginación y filtros' })
  @ApiOkResponse({ type: Tower, isArray: true })
  findAll(@Query() filter: FilterTowerDto) {
    return this.towerService.findAll(filter);
  }

  @Get('residential-complex/:residentialComplexId')
  @Auth(Role.ADMIN)
  @ApiOperation({
    summary: 'Listar todas las torres de un conjunto residencial',
  })
  @ApiOkResponse({ type: Tower, isArray: true })
  findAllByResidentialComplex(
    @Param('residentialComplexId', ParseUUIDPipe) residentialComplexId: string,
    @Query() pagination: PaginationQueryDto,
  ) {
    return this.towerService.findAllByResidentialComplex(
      residentialComplexId,
      pagination,
    );
  }

  @Get(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Obtener una torre por id' })
  @ApiOkResponse({ type: Tower })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.towerService.findOne(id);
  }

  @Patch(':id')
  @Auth(Role.ADMIN)
  @ApiOperation({ summary: 'Actualizar una torre' })
  @ApiOkResponse({ type: Tower })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTowerDto: UpdateTowerDto,
  ) {
    return this.towerService.update(id, updateTowerDto);
  }

  @Delete(':id')
  @Auth(Role.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar (soft delete) una torre' })
  @ApiNoContentResponse()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.towerService.remove(id);
  }
}
