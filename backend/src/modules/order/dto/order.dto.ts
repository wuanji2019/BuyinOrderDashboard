import {
  IsOptional,
  IsArray,
  IsString,
  IsNumber,
  IsDateString,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';

export class OrderQueryDto {
  @IsOptional()
  @Type(() => Date)
  startDate?: Date;

  @IsOptional()
  @Type(() => Date)
  endDate?: Date;

  @IsOptional()
  orderStatus?: string;

  @IsOptional()
  source?: string;

  @IsOptional()
  videoId?: string;

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}

export class OrderSummary {
  totalAmount: number;
  totalCommission: number;
  orderCount: number;
  avgOrderAmount: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export class BulkImportOrderDto {
  @IsArray()
  @IsOptional()
  orders?: BulkImportOrderItemDto[];
}

export class BulkImportOrderItemDto {
  @IsString()
  userName: string;

  @IsString()
  orderId: string;

  @IsString()
  productId: string;

  @IsString()
  productName: string;

  @IsNumber()
  productPrice: number;

  @IsNumber()
  orderAmount: number;

  @IsNumber()
  commission: number;

  @IsDateString()
  orderDate: string;

  @IsString()
  orderStatus: string;

  @IsString()
  @IsOptional()
  source?: string;

  @IsString()
  @IsOptional()
  sourceId?: string;

  @IsString()
  @IsOptional()
  videoId?: string;

  // 新增字段

  @IsString()
  @IsOptional()
  productDetail?: string;

  @IsNumber()
  commissionRate: number;

  @IsNumber()
  estimatedCommission: number;

  @IsNumber()
  realCommission: number;

  @IsDateString()
  @IsOptional()
  payTime?: string;

  @IsDateString()
  @IsOptional()
  confirmTime?: string;

  @IsDateString()
  @IsOptional()
  settleTime?: string;

  @IsNumber()
  promotionSource: number;

  @IsNumber()
  userProfitRatio: number;

  @IsNumber()
  platformServiceFee: number;

  @IsString()
  @IsOptional()
  accountType?: string;

  @IsNumber()
  totalCommission: number;

  @IsNumber()
  estimatedUserCommission: number;

  @IsNumber()
  estimatedInstCommission: number;

  @IsNumber()
  settleUserCommission: number;

  @IsNumber()
  settleInstCommission: number;

  @IsBoolean()
  @IsOptional()
  isHaitao?: boolean;

  @IsBoolean()
  @IsOptional()
  stageOrder?: boolean;

  @IsDateString()
  @IsOptional()
  stageOnePayTime?: string;

  @IsDateString()
  @IsOptional()
  stageTwoPayTime?: string;

  @IsNumber()
  stageOnePayMoney: number;

  @IsBoolean()
  @IsOptional()
  buyAtEase?: boolean;

  @IsString()
  @IsOptional()
  shopId?: string;

  @IsString()
  @IsOptional()
  shopName?: string;

  @IsBoolean()
  @IsOptional()
  commissionInvoice?: boolean;

  @IsBoolean()
  @IsOptional()
  isSteppedPlan?: boolean;

  @IsNumber()
  @IsOptional()
  thresholdOrderCount?: number;

  @IsNumber()
  @IsOptional()
  steppedRatio?: number;

  @IsNumber()
  estimatedUserSteppedCommission: number;

  @IsNumber()
  estimatedInstSteppedCommission: number;

  @IsNumber()
  settleUserSteppedCommission: number;

  @IsNumber()
  settleInstSteppedCommission: number;

  @IsString()
  @IsOptional()
  estimatedSettleTime?: string;

  @IsBoolean()
  @IsOptional()
  multiSettled?: boolean;

  @IsString()
  @IsOptional()
  unsettledEvent?: string;

  @IsNumber()
  settleTechServiceFee: number;

  @IsString()
  @IsOptional()
  buyerAppId?: string;

  @IsNumber()
  frozenRate: number;

  @IsString()
  @IsOptional()
  unsettledCode?: string;

  @IsString()
  @IsOptional()
  contentType?: string;

  @IsString()
  @IsOptional()
  mediaTypeGroupName?: string;

  @IsNumber()
  cosRatioType: number;

  @IsBoolean()
  @IsOptional()
  hasBonusRatio?: boolean;

  @IsNumber()
  instantRetailBizType: number;

  @IsString()
  @IsOptional()
  cosRatioTypeName?: string;

  @IsBoolean()
  @IsOptional()
  expired?: boolean;
}

export class BulkImportOrderResponseDto {
  success: boolean;
  imported: number;
  created?: number;
  updated?: number;
  failed: number;
  errors?: Array<{ index: number; error: string }>;
}
