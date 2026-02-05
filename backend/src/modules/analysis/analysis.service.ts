import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../order/entities/order.entity';
import { Video } from '../video/entities/video.entity';
import {
  AnalysisQueryDto,
  OrderAnalysis,
  ConversionRate,
} from './dto/analysis.dto';

@Injectable()
export class AnalysisService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(Video)
    private videoRepository: Repository<Video>,
  ) {}

  async analyzeOrderEffectiveness(
    query: AnalysisQueryDto,
  ): Promise<OrderAnalysis[]> {
    const { userId, startDate, endDate, dimension = 'user' } = query;

    const orderQuery = this.orderRepository.createQueryBuilder('order');
    const videoQuery = this.videoRepository.createQueryBuilder('video');

    if (startDate && endDate) {
      orderQuery.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
      videoQuery.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      orderQuery.andWhere('order.orderDate >= :startDate', { startDate });
      videoQuery.andWhere('video.playDate >= :startDate', { startDate });
    } else if (endDate) {
      orderQuery.andWhere('order.orderDate <= :endDate', { endDate });
      videoQuery.andWhere('video.playDate <= :endDate', { endDate });
    }

    if (userId) {
      orderQuery.andWhere('order.userId = :userId', { userId });
      videoQuery.andWhere('video.userId = :userId', { userId });
    }

    const orders = await orderQuery.getMany();
    const videos = await videoQuery.getMany();

    if (dimension === 'user') {
      const userMap = new Map<string, OrderAnalysis>();

      for (const order of orders) {
        if (!userMap.has(order.userName)) {
          userMap.set(order.userName, {
            userName: order.userName,
            totalAmount: 0,
            totalCommission: 0,
            orderCount: 0,
            avgOrderAmount: 0,
          });
        }
        const analysis = userMap.get(order.userName)!;
        analysis.totalAmount += order.orderAmount;
        analysis.totalCommission += order.commission;
        analysis.orderCount++;
      }

      const result = Array.from(userMap.values()).map((a) => ({
        ...a,
        avgOrderAmount: parseFloat((a.totalAmount / a.orderCount).toFixed(2)),
      }));

      return result;
    } else if (dimension === 'time') {
      const dateMap = new Map<
        string,
        OrderAnalysis & { totalPlays?: number }
      >();

      for (const order of orders) {
        const dateKey = order.orderDate.toISOString().split('T')[0];
        if (!dateMap.has(dateKey)) {
          dateMap.set(dateKey, {
            date: dateKey,
            totalAmount: 0,
            totalCommission: 0,
            orderCount: 0,
            avgOrderAmount: 0,
            totalPlays: 0,
          });
        }
        const analysis = dateMap.get(dateKey)!;
        analysis.totalAmount += order.orderAmount;
        analysis.totalCommission += order.commission;
        analysis.orderCount++;
      }

      for (const video of videos) {
        const dateKey = video.playDate.toISOString().split('T')[0];
        if (!dateMap.has(dateKey)) {
          dateMap.set(dateKey, {
            date: dateKey,
            totalAmount: 0,
            totalCommission: 0,
            orderCount: 0,
            avgOrderAmount: 0,
            totalPlays: 0,
          });
        }
        const analysis = dateMap.get(dateKey)!;
        analysis.totalPlays = (analysis.totalPlays || 0) + video.playCount;
      }

      const result = Array.from(dateMap.values())
        .map((a) => ({
          ...a,
          avgOrderAmount:
            a.orderCount > 0
              ? parseFloat((a.totalAmount / a.orderCount).toFixed(2))
              : 0,
          conversionRate:
            a.totalPlays && a.totalPlays > 0
              ? parseFloat(((a.orderCount / a.totalPlays) * 100).toFixed(2))
              : 0,
        }))
        .sort((a, b) => a.date!.localeCompare(b.date!));

      return result;
    }

    return [];
  }

  async getConversionRate(query: AnalysisQueryDto): Promise<ConversionRate> {
    const { userId, startDate, endDate, videoId } = query;

    const videoQuery = this.videoRepository.createQueryBuilder('video');
    const orderQuery = this.orderRepository.createQueryBuilder('order');

    if (startDate && endDate) {
      videoQuery.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
      orderQuery.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      videoQuery.andWhere('video.playDate >= :startDate', { startDate });
      orderQuery.andWhere('order.orderDate >= :startDate', { startDate });
    } else if (endDate) {
      videoQuery.andWhere('video.playDate <= :endDate', { endDate });
      orderQuery.andWhere('order.orderDate <= :endDate', { endDate });
    }

    if (userId) {
      videoQuery.andWhere('video.userId = :userId', { userId });
      orderQuery.andWhere('order.userId = :userId', { userId });
    }

    if (videoId) {
      videoQuery.andWhere('video.videoId = :videoId', { videoId });
      orderQuery.andWhere('order.videoId = :videoId', { videoId });
    }

    const videos = await videoQuery.getMany();
    const orders = await orderQuery.getMany();

    const totalPlays = videos.reduce((sum, v) => sum + v.playCount, 0);
    const totalOrders = orders.length;
    const rate = totalPlays > 0 ? (totalOrders / totalPlays) * 100 : 0;

    return {
      totalPlays,
      totalOrders,
      rate: parseFloat(rate.toFixed(2)),
    };
  }
}
