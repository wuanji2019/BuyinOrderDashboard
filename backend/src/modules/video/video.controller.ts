import { Controller, Get, Post, Param, Query, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { VideoService } from './video.service';
import { VideoQueryDto, VideoSummary, VideoTrend, PaginatedResponse, BulkImportVideoDto, BulkImportResponseDto } from './dto/video.dto';
import { Video } from './entities/video.entity';

@Controller('video')
export class VideoController {
  constructor(private readonly videoService: VideoService) {}

  @Get()
  findAll(@Query() query: VideoQueryDto): Promise<PaginatedResponse<Video>> {
    return this.videoService.findAll(query);
  }

  @Get('summary')
  getSummary(@Query() query: VideoQueryDto): Promise<VideoSummary> {
    return this.videoService.getSummary(query);
  }

  @Get('trend')
  getTrend(@Query() query: VideoQueryDto): Promise<VideoTrend[]> {
    return this.videoService.getTrend(query);
  }

  @Get('user/:userId')
  findByUser(
    @Param('userId') userId: string,
    @Query() query: VideoQueryDto,
  ): Promise<PaginatedResponse<Video>> {
    return this.videoService.findByUser(userId, query);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Video> {
    return this.videoService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Video>): Promise<Video> {
    return this.videoService.create(data);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.OK)
  async bulkImport(@Body() dto: BulkImportVideoDto): Promise<BulkImportResponseDto> {
    return this.videoService.bulkImport(dto.videos || []);
  }
}
