import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VideoModule } from './modules/video/video.module';
import { OrderModule } from './modules/order/order.module';
import { AnalysisModule } from './modules/analysis/analysis.module';
import { Video } from './modules/video/entities/video.entity';
import { Order } from './modules/order/entities/order.entity';

const dbType = process.env.DB_TYPE || 'sqlite';

const getDatabaseConfig = () => {
  if (dbType === 'sqlite') {
    return {
      type: 'sqlite',
      database: process.env.DB_DATABASE || './data/buyin_order_dashboard.sqlite',
      entities: [Video, Order],
      synchronize: true,
      logging: true,
    };
  }

  return {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'buyin_order_dashboard',
    entities: [Video, Order],
    synchronize: true,
    logging: true,
  };
};

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(getDatabaseConfig() as any),
    VideoModule,
    OrderModule,
    AnalysisModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
