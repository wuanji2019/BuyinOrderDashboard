import {
  IsOptional,
  IsArray,
  IsString,
  IsNumber,
  IsDateString,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';

export class VideoQueryDto {
  @IsOptional()
  userId?: string;

  @IsOptional()
  @Type(() => Date)
  startDate?: Date;

  @IsOptional()
  @Type(() => Date)
  endDate?: Date;

  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}

export class VideoSummary {
  totalPlayDuration: number;
  totalPlayCount: number;
  avgCompleteRate: number;
  videoCount: number;
}

export class VideoTrend {
  date: string;
  playDuration: number;
  playCount: number;
  avgCompleteRate: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export class BulkImportVideoDto {
  @IsArray()
  @IsOptional()
  videos?: BulkImportVideoItemDto[];
}

export class BulkImportVideoItemDto {
  @IsString()
  userId?: string;

  @IsString()
  userName?: string;

  @IsString()
  videoId: string;

  @IsString()
  videoTitle: string;

  @IsNumber()
  playDuration: number;

  @IsNumber()
  playCount: number;

  @IsNumber()
  completeRate: number;

  @IsDateString()
  playDate: string;

  @IsArray()
  @IsOptional()
  tags?: string[];

  // 新增字段

  @IsOptional()
  @IsString()
  playUrl?: string;

  @IsOptional()
  @IsString()
  previewPic?: string;

  @IsNumber()
  likeSum: number;

  @IsNumber()
  commentSum: number;

  @IsNumber()
  reshareSum?: number;

  @IsNumber()
  promotionSum: number;

  @IsNumber()
  gpm: number;

  @IsNumber()
  gpmHigh: number;

  @IsNumber()
  gpmLow: number;

  @IsNumber()
  gpmStatus: number;

  @IsNumber()
  saleHigh: number;

  @IsNumber()
  saleLow: number;

  @IsNumber()
  saleStatus: number;

  @IsNumber()
  liveSale: number;

  @IsOptional()
  @IsString()
  contentUrl?: string;

  @IsOptional()
  @IsBoolean()
  exhibitTraffic?: boolean;

  @IsOptional()
  @IsBoolean()
  withProduct?: boolean;

  @IsOptional()
  @IsBoolean()
  canVisit?: boolean;

  @IsOptional()
  @IsString()
  trafficSummary?: string;

  @IsOptional()
  @IsString()
  recommendNum?: string;

  @IsOptional()
  @IsString()
  recommendRate?: string;

  @IsOptional()
  relatedProducts?: any;
}

export class BulkImportResponseDto {
  success: boolean;
  imported: number;
  created?: number;
  updated?: number;
  failed: number;
  errors?: Array<{ index: number; error: string }>;
}
