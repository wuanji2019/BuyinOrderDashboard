import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalysisController } from './analysis.controller';
import { AnalysisService } from './analysis.service';
import { Order } from '../order/entities/order.entity';
import { Video } from '../video/entities/video.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Video])],
  controllers: [AnalysisController],
  providers: [AnalysisService],
})
export class AnalysisModule {}
