import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResidentialComplex } from './entities/residential-complex.entity';
import { ResidentialComplexController } from './residential-complex.controller';
import { ResidentialComplexRepository } from './residential-complex.repository';
import { ResidentialComplexService } from './residential-complex.service';

@Module({
  imports: [TypeOrmModule.forFeature([ResidentialComplex])],
  controllers: [ResidentialComplexController],
  providers: [ResidentialComplexService, ResidentialComplexRepository],
  exports: [ResidentialComplexService],
})
export class ResidentialComplexModule {}
