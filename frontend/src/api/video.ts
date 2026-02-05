import request from './request';
import type { VideoData, VideoQueryParams, VideoSummary, VideoTrend, PaginatedResponse } from '@/types/video';

export const videoApi = {
  getList(params: VideoQueryParams): Promise<PaginatedResponse<VideoData>> {
    return request.get('/video', { params });
  },

  getDetail(id: string): Promise<VideoData> {
    return request.get(`/video/${id}`);
  },

  getSummary(params: VideoQueryParams): Promise<VideoSummary> {
    return request.get('/video/summary', { params });
  },

  getUserVideo(userId: string, params: VideoQueryParams): Promise<PaginatedResponse<VideoData>> {
    return request.get(`/video/user/${userId}`, { params });
  },

  getTrend(params: VideoQueryParams): Promise<VideoTrend[]> {
    return request.get('/video/trend', { params });
  },
};
