import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../entities/user.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindOneUserUseCase{
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ){} 

  public execute(id: string){
    return this.userRepository.findOneOrFail({ where: {id}})
  }
}