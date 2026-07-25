import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserController } from './user.controller';
import {
  CreateUserUseCase,
  FindAllUsersUseCase,
  FindOneUserByEmailUseCase,
  FindOneUserUseCase,
} from "./use-cases";

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
  ],
  providers: [
    CreateUserUseCase,
    FindAllUsersUseCase,
    FindOneUserByEmailUseCase,
    FindOneUserUseCase,
  ],
  controllers: [UserController],
  exports: [
    CreateUserUseCase,
    FindOneUserByEmailUseCase,
    FindOneUserUseCase,
  ]
})
export class UserModule {}