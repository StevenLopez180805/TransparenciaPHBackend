import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResidentialComplexModule } from '../residential-complex/residential-complex.module';
import { Tower } from './entities/tower.entity';
import { TowerController } from './tower.controller';
import { TowerRepository } from './tower.repository';
import { TowerService } from './tower.service';

@Module({
  imports: [TypeOrmModule.forFeature([Tower]), ResidentialComplexModule],
  controllers: [TowerController],
  providers: [TowerService, TowerRepository],
  exports: [TowerService],
})
export class TowerModule {}
