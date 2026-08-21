import { InjectRepository } from "@nestjs/typeorm";
import { Movement } from "../entities/movement.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FindOneMovementUseCase {
  constructor(
    @InjectRepository(Movement)
    private readonly movementRepository: Repository<Movement>,
  ) { }

  public execute(id: string) {
    return this.movementRepository.findOneOrFail({ where: { id } });
  }
}
