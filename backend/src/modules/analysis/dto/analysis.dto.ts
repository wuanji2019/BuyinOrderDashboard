import { IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class AnalysisQueryDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @Type(() => Date)
  startDate?: Date;

  @IsOptional()
  @Type(() => Date)
  endDate?: Date;

  @IsOptional()
  @IsString()
  dimension?: 'user' | 'time';

  @IsOptional()
  @IsString()
  videoId?: string;
}

export class OrderAnalysis {
  userId?: string;
  userName?: string;
  date?: string;
  totalAmount: number;
  totalCommission: number;
  orderCount: number;
  avgOrderAmount: number;
  conversionRate?: number;
}

export class ConversionRate {
  totalPlays: number;
  totalOrders: number;
  rate: number;
}
