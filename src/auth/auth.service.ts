import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

import {
  CreateUserUseCase,
  FindOneUserByEmailUseCase,
} from '../user/use-cases';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findOneUserByEmailUseCase: FindOneUserByEmailUseCase,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const exists = await this.findOneUserByEmailUseCase.execute(
      registerDto.email,
    );

    if (exists) {
      throw new ConflictException('Email already exists');
    }

    const saltRounds = this.configService.getOrThrow<number>(
      'BCRYPT_SALT_ROUNDS',
    );

    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      saltRounds,
    );

    const user = await this.createUserUseCase.execute({
      ...registerDto,
      password: hashedPassword,
    });

    return {
      user,
      access_token: await this.generateJwt(user.id, user.email),
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.findOneUserByEmailUseCase.execute(
      loginDto.email,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const validPassword = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!validPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      user,
      access_token: await this.generateJwt(user.id, user.email),
    };
  }

  private async generateJwt(id: string, email: string) {
    return this.jwtService.signAsync({
      sub: id,
      email,
    });
  }
}