import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Video } from './entities/video.entity';
import {
  VideoQueryDto,
  VideoSummary,
  VideoTrend,
  PaginatedResponse,
  BulkImportVideoItemDto,
  BulkImportResponseDto,
} from './dto/video.dto';

@Injectable()
export class VideoService {
  constructor(
    @InjectRepository(Video)
    private videoRepository: Repository<Video>,
  ) {}

  async findAll(query: VideoQueryDto): Promise<PaginatedResponse<Video>> {
    const { userId, startDate, endDate, page = 1, pageSize = 20 } = query;

    const queryBuilder = this.videoRepository.createQueryBuilder('video');

    if (userId) {
      queryBuilder.andWhere('video.userId = :userId', { userId });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('video.playDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('video.playDate <= :endDate', { endDate });
    }

    queryBuilder.orderBy('video.playDate', 'DESC');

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

  async findOne(id: string): Promise<Video> {
    const video = await this.videoRepository.findOne({ where: { id } });
    if (!video) {
      throw new NotFoundException(`Video with id ${id} not found`);
    }
    return video;
  }

  async getSummary(query: VideoQueryDto): Promise<VideoSummary> {
    const { userId, startDate, endDate } = query;

    const queryBuilder = this.videoRepository.createQueryBuilder('video');

    if (userId) {
      queryBuilder.andWhere('video.userId = :userId', { userId });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('video.playDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('video.playDate <= :endDate', { endDate });
    }

    const videos = await queryBuilder.getMany();

    if (videos.length === 0) {
      return {
        totalPlayDuration: 0,
        totalPlayCount: 0,
        avgCompleteRate: 0,
        videoCount: 0,
      };
    }

    const totalPlayDuration = videos.reduce(
      (sum, v) => sum + v.playDuration,
      0,
    );
    const totalPlayCount = videos.reduce((sum, v) => sum + v.playCount, 0);
    const avgCompleteRate =
      videos.reduce((sum, v) => sum + v.completeRate, 0) / videos.length;

    return {
      totalPlayDuration,
      totalPlayCount,
      avgCompleteRate: parseFloat(avgCompleteRate.toFixed(2)),
      videoCount: videos.length,
    };
  }

  async findByUser(
    userId: string,
    query: VideoQueryDto,
  ): Promise<PaginatedResponse<Video>> {
    const { startDate, endDate, page = 1, pageSize = 20 } = query;

    const queryBuilder = this.videoRepository.createQueryBuilder('video');
    queryBuilder.andWhere('video.userId = :userId', { userId });

    if (startDate && endDate) {
      queryBuilder.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('video.playDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('video.playDate <= :endDate', { endDate });
    }

    queryBuilder.orderBy('video.playDate', 'DESC');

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

  async getTrend(query: VideoQueryDto): Promise<VideoTrend[]> {
    const { userId, startDate, endDate } = query;

    const queryBuilder = this.videoRepository.createQueryBuilder('video');

    if (userId) {
      queryBuilder.andWhere('video.userId = :userId', { userId });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere('video.playDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    } else if (startDate) {
      queryBuilder.andWhere('video.playDate >= :startDate', { startDate });
    } else if (endDate) {
      queryBuilder.andWhere('video.playDate <= :endDate', { endDate });
    }

    const videos = await queryBuilder
      .orderBy('video.playDate', 'ASC')
      .getMany();

    const trendMap = new Map<string, VideoTrend>();

    for (const video of videos) {
      const dateKey = video.playDate.toISOString().split('T')[0];

      if (!trendMap.has(dateKey)) {
        trendMap.set(dateKey, {
          date: dateKey,
          playDuration: 0,
          playCount: 0,
          avgCompleteRate: 0,
        });
      }

      const trend = trendMap.get(dateKey)!;
      trend.playDuration += video.playDuration;
      trend.playCount += video.playCount;
      trend.avgCompleteRate += video.completeRate;
    }

    const result = Array.from(trendMap.values()).map((trend) => ({
      ...trend,
      avgCompleteRate: parseFloat(
        (trend.avgCompleteRate / trend.playCount).toFixed(2),
      ),
    }));

    return result;
  }

  async bulkImport(
    items: BulkImportVideoItemDto[],
  ): Promise<BulkImportResponseDto> {
    const errors: Array<{ index: number; error: string }> = [];
    const successItems: Partial<Video>[] = [];
    let updatedCount = 0;
    let createdCount = 0;

    for (const [index, item] of items.entries()) {
      try {
        if (!item.videoId) {
          throw new Error('Missing required fields');
        }

        const videoData = {
          userId: item.userId,
          userName: item.userName,
          videoId: item.videoId,
          videoTitle: item.videoTitle || '',
          playDuration: item.playDuration || 0,
          playCount: item.playCount || 0,
          completeRate: item.completeRate || 0,
          playDate: new Date(item.playDate),
          tags: item.tags,
          playUrl: item.playUrl || '',
          previewPic: item.previewPic || '',
          likeSum: item.likeSum || 0,
          commentSum: item.commentSum || 0,
          reshareSum: item.reshareSum || 0,
          promotionSum: item.promotionSum || 0,
          gpm: item.gpm || 0,
          gpmHigh: item.gpmHigh || 0,
          gpmLow: item.gpmLow || 0,
          gpmStatus: item.gpmStatus || 0,
          saleHigh: item.saleHigh || 0,
          saleLow: item.saleLow || 0,
          saleStatus: item.saleStatus || 0,
          liveSale: item.liveSale || 0,
          contentUrl: item.contentUrl || '',
          exhibitTraffic: item.exhibitTraffic,
          withProduct: item.withProduct,
          canVisit: item.canVisit,
          trafficSummary: item.trafficSummary || '',
          recommendNum: item.recommendNum || '',
          recommendRate: item.recommendRate || '',
          relatedProducts: item.relatedProducts || null,
        };

        const existingVideo = await this.videoRepository.findOne({
          where: { videoId: item.videoId },
        });

        if (existingVideo) {
          await this.videoRepository.update(existingVideo.id, videoData);
          updatedCount++;
        } else {
          successItems.push(videoData);
          createdCount++;
        }
      } catch (error: any) {
        errors.push({ index, error: error.message });
      }
    }

    if (successItems.length > 0) {
      const videos = successItems.map((d) => this.videoRepository.create(d));
      await this.videoRepository.save(videos);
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

  async create(data: Partial<Video>): Promise<Video> {
    const video = this.videoRepository.create(data);
    return this.videoRepository.save(video);
  }
}
