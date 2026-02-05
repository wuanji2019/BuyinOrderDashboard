import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import {
  OrderQueryDto,
  OrderSummary,
  PaginatedResponse,
  BulkImportOrderItemDto,
  BulkImportOrderResponseDto,
} from './dto/order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async findAll(query: OrderQueryDto): Promise<PaginatedResponse<Order>> {
    const {
      startDate,
      endDate,
      orderStatus,
      source,
      videoId,
      page = 1,
      pageSize = 20,
    } = query;

    const queryBuilder = this.orderRepository.createQueryBuilder('order');

    if (orderStatus) {
      queryBuilder.andWhere('order.orderStatus = :orderStatus', {
        orderStatus,
      });
    }

    if (source) {
      queryBuilder.andWhere('order.source = :source', { source });
    }

    if (videoId) {
      queryBuilder.andWhere('order.videoId = :videoId', { videoId });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('order.orderDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('order.orderDate <= :endDate', { endDate });
    }

    queryBuilder.orderBy('order.orderDate', 'DESC');

    const [data, total] = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    return {
      data,
      total,
      page,
      pageSize,
    };
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with id ${id} not found`);
    }
    return order;
  }

  async getSummary(query: OrderQueryDto): Promise<OrderSummary> {
    const { startDate, endDate, orderStatus, source, videoId } = query;

    const queryBuilder = this.orderRepository.createQueryBuilder('order');

    if (orderStatus) {
      queryBuilder.andWhere('order.orderStatus = :orderStatus', {
        orderStatus,
      });
    }

    if (source) {
      queryBuilder.andWhere('order.source = :source', { source });
    }

    if (videoId) {
      queryBuilder.andWhere('order.videoId = :videoId', { videoId });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('order.orderDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('order.orderDate <= :endDate', { endDate });
    }

    const orders = await queryBuilder.getMany();

    if (orders.length === 0) {
      return {
        totalAmount: 0,
        totalCommission: 0,
        orderCount: 0,
        avgOrderAmount: 0,
      };
    }

    const totalAmount = orders.reduce((sum, o) => sum + o.orderAmount, 0);
    const totalCommission = orders.reduce((sum, o) => sum + o.commission, 0);
    const avgOrderAmount = totalAmount / orders.length;

    return {
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      totalCommission: parseFloat(totalCommission.toFixed(2)),
      orderCount: orders.length,
      avgOrderAmount: parseFloat(avgOrderAmount.toFixed(2)),
    };
  }

  async findByUser(query: OrderQueryDto): Promise<PaginatedResponse<Order>> {
    const {
      startDate,
      endDate,
      orderStatus,
      source,
      page = 1,
      pageSize = 20,
    } = query;

    const queryBuilder = this.orderRepository.createQueryBuilder('order');

    if (orderStatus) {
      queryBuilder.andWhere('order.orderStatus = :orderStatus', {
        orderStatus,
      });
    }

    if (source) {
      queryBuilder.andWhere('order.source = :source', { source });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('order.orderDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('order.orderDate <= :endDate', { endDate });
    }

    queryBuilder.orderBy('order.orderDate', 'DESC');

    const [data, total] = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    return {
      data,
      total,
      page,
      pageSize,
    };
  }

  async findByProduct(
    productId: string,
    query: OrderQueryDto,
  ): Promise<PaginatedResponse<Order>> {
    const { startDate, endDate, orderStatus, page = 1, pageSize = 20 } = query;

    const queryBuilder = this.orderRepository.createQueryBuilder('order');
    queryBuilder.andWhere('order.productId = :productId', { productId });

    if (orderStatus) {
      queryBuilder.andWhere('order.orderStatus = :orderStatus', {
        orderStatus,
      });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('order.orderDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('order.orderDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('order.orderDate <= :endDate', { endDate });
    }

    queryBuilder.orderBy('order.orderDate', 'DESC');

    const [data, total] = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    return {
      data,
      total,
      page,
      pageSize,
    };
  }

  async bulkImport(
    items: BulkImportOrderItemDto[],
  ): Promise<BulkImportOrderResponseDto> {
    const errors: Array<{ index: number; error: string }> = [];
    const successItems: Partial<Order>[] = [];
    let updatedCount = 0;
    let createdCount = 0;

    for (const [index, item] of items.entries()) {
      try {
        if (!item.orderId) {
          throw new Error('Missing required fields');
        }

        const orderData = {
          userName: item.userName,
          orderId: item.orderId,
          productId: item.productId || '',
          productName: item.productName || '',
          productPrice: item.productPrice || 0,
          orderAmount: item.orderAmount || 0,
          commission: item.commission || 0,
          orderDate: new Date(item.orderDate),
          orderStatus: item.orderStatus || 'unknown',
          source: item.source,
          sourceId: item.sourceId,
          videoId: item.videoId,
          productDetail: item.productDetail || '',
          commissionRate: item.commissionRate || 0,
          estimatedCommission: item.estimatedCommission || 0,
          realCommission: item.realCommission || 0,
          payTime: item.payTime ? new Date(item.payTime) : undefined,
          confirmTime: item.confirmTime
            ? new Date(item.confirmTime)
            : undefined,
          promotionSource: item.promotionSource || 0,
          userProfitRatio: item.userProfitRatio || 0,
          platformServiceFee: item.platformServiceFee || 0,
          accountType: item.accountType || '',
          totalCommission: item.totalCommission || 0,
          estimatedUserCommission: item.estimatedUserCommission || 0,
          estimatedInstCommission: item.estimatedInstCommission || 0,
          settleUserCommission: item.settleUserCommission || 0,
          settleInstCommission: item.settleInstCommission || 0,
          isHaitao: item.isHaitao || false,
          stageOrder: item.stageOrder || false,
          stageOnePayTime: item.stageOnePayTime
            ? new Date(item.stageOnePayTime)
            : undefined,
          stageTwoPayTime: item.stageTwoPayTime
            ? new Date(item.stageTwoPayTime)
            : undefined,
          stageOnePayMoney: item.stageOnePayMoney || 0,
          buyAtEase: item.buyAtEase || false,
          shopId: item.shopId || '',
          shopName: item.shopName || '',
          commissionInvoice: item.commissionInvoice || false,
          isSteppedPlan: item.isSteppedPlan || false,
          thresholdOrderCount: item.thresholdOrderCount || undefined,
          steppedRatio: item.steppedRatio || undefined,
          estimatedUserSteppedCommission:
            item.estimatedUserSteppedCommission || 0,
          estimatedInstSteppedCommission:
            item.estimatedInstSteppedCommission || 0,
          settleUserSteppedCommission: item.settleUserSteppedCommission || 0,
          settleInstSteppedCommission: item.settleInstSteppedCommission || 0,
          estimatedSettleTime: item.estimatedSettleTime || '',
          multiSettled: item.multiSettled || false,
          unsettledEvent: item.unsettledEvent || '',
          settleTechServiceFee: item.settleTechServiceFee || 0,
          buyerAppId: item.buyerAppId || '',
          frozenRate: item.frozenRate || 0,
          unsettledCode: item.unsettledCode || '',
          contentType: item.contentType || '',
          mediaTypeGroupName: item.mediaTypeGroupName || '',
          cosRatioType: item.cosRatioType || 0,
          hasBonusRatio: item.hasBonusRatio || false,
          instantRetailBizType: item.instantRetailBizType || 0,
          cosRatioTypeName: item.cosRatioTypeName || '',
          expired: item.expired || false,
        };

        const existingOrder = await this.orderRepository.findOne({
          where: { orderId: item.orderId },
        });

        if (existingOrder) {
          await this.orderRepository.update(existingOrder.id, orderData);
          updatedCount++;
        } else {
          successItems.push(orderData);
          createdCount++;
        }
      } catch (error: any) {
        errors.push({ index, error: error.message });
      }
    }

    if (successItems.length > 0) {
      const orders = successItems.map((d) => this.orderRepository.create(d));
      await this.orderRepository.save(orders);
    }

    return {
      success: errors.length === 0,
      imported: successItems.length + updatedCount,
      created: createdCount,
      updated: updatedCount,
      failed: errors.length,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  async create(data: Partial<Order>): Promise<Order> {
    const order = this.orderRepository.create(data);
    return this.orderRepository.save(order);
  }
}
