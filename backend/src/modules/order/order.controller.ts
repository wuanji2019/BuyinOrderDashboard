import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { OrderService } from './order.service';
import {
  OrderQueryDto,
  OrderSummary,
  PaginatedResponse,
  BulkImportOrderDto,
  BulkImportOrderResponseDto,
} from './dto/order.dto';
import { Order } from './entities/order.entity';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  findAll(@Query() query: OrderQueryDto): Promise<PaginatedResponse<Order>> {
    return this.orderService.findAll(query);
  }

  @Get('summary')
  getSummary(@Query() query: OrderQueryDto): Promise<OrderSummary> {
    return this.orderService.getSummary(query);
  }

  @Get('product/:productId')
  findByProduct(
    @Param('productId') productId: string,
    @Query() query: OrderQueryDto,
  ): Promise<PaginatedResponse<Order>> {
    return this.orderService.findByProduct(productId, query);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Order> {
    return this.orderService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Order>): Promise<Order> {
    return this.orderService.create(data);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.OK)
  async bulkImport(
    @Body() dto: BulkImportOrderDto,
  ): Promise<BulkImportOrderResponseDto> {
    return this.orderService.bulkImport(dto.orders || []);
  }
}
