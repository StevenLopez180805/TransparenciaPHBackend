import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FindOneMovementUseCase } from './use-cases/find-one-movement.use-case';
import { FindAllMovementsUseCase } from './use-cases/find-all-movements.use-case';
import { CreateMovementUseCase } from './use-cases';
import { CreateMovementDto } from './dto/create-movement.dto';
import { Auth, CurrentUser } from '../auth/decorators';
import { Role } from '../user/types';
import { User } from '../user/entities/user.entity';

@Controller('movements')
export class MovementController {
  constructor(
    private readonly findOneMovementUseCase: FindOneMovementUseCase,
    private readonly findAllMovementsUseCase: FindAllMovementsUseCase,
    private readonly createMovementUseCase: CreateMovementUseCase
  ) {}

  @Post()
  @Auth(Role.COUNTER)
  create(@Body() dto: CreateMovementDto, @CurrentUser() user: User) {
    return this.createMovementUseCase.execute(dto, user);
  }

  @Get()
  @Auth()
  findAll() {
    return this.findAllMovementsUseCase.execute();
  }

  @Get(':id')
  @Auth()
  findOne(@Param('id') id: string) {
    return this.findOneMovementUseCase.execute(id);
  }
}
