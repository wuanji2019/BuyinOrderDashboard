export interface VideoData {
  id: string;
  userId: string;
  userName: string;
  videoId: string;
  videoTitle: string;
  playDuration: number;
  playCount: number;
  completeRate: number;
  playDate: string;
  tags?: string[];
  createdAt: string;
}

export interface VideoQueryParams {
  userId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

export interface VideoSummary {
  totalPlayDuration: number;
  totalPlayCount: number;
  avgCompleteRate: number;
  videoCount: number;
}

export interface VideoTrend {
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
