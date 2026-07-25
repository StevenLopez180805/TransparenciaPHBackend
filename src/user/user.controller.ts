import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FindOneUserUseCase } from './use-cases/find-one-user.use-case';
import { FindAllUsersUseCase } from './use-cases/find-all-users.use-case';
import { CreateUserUseCase } from './use-cases';
import { CreateUserDto } from './dto/create-user.dto';
import { Auth } from '../auth/decorators';
import { Role } from './types';

@Controller('users')
export class UserController {
  constructor(
    private readonly findOneUserUseCase: FindOneUserUseCase,
    private readonly findAllUsersUseCase: FindAllUsersUseCase,
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  @Post()
  @Auth(Role.ADMIN)
  create(@Body() dto: CreateUserDto) {
    return this.createUserUseCase.execute(dto);
  }

  @Get()
  @Auth(Role.ADMIN)
  findAll() {
    return this.findAllUsersUseCase.execute();
  }

  @Get(':id')
  @Auth(Role.ADMIN)
  findOne(@Param('id') id: string) {
    return this.findOneUserUseCase.execute(id);
  }
}