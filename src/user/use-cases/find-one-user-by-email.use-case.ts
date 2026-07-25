import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../entities/user.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindOneUserByEmailUseCase{
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ){} 

  public execute(email: string){
    return this.userRepository
    .createQueryBuilder('user')
    .addSelect('user.password')
    .where('user.email = :email', { email })
    .getOne();
  }
}