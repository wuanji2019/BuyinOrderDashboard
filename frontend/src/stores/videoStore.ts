import { defineStore } from 'pinia';
import { ref } from 'vue';
import { videoApi } from '@/api/video';
import type { VideoData, VideoQueryParams, VideoSummary } from '@/types/video';

export const useVideoStore = defineStore('video', () => {
  const videoList = ref<VideoData[]>([]);
  const summary = ref<VideoSummary | null>(null);
  const loading = ref(false);
  const pagination = ref({ page: 1, pageSize: 20, total: 0 });

  const fetchVideoList = async (params: VideoQueryParams) => {
    loading.value = true;
    try {
      const res = await videoApi.getList(params);
      videoList.value = res.data;
      pagination.value = { page: res.page, pageSize: res.pageSize, total: res.total };
    } finally {
      loading.value = false;
    }
  };

  const fetchSummary = async (params: VideoQueryParams) => {
    loading.value = true;
    try {
      summary.value = await videoApi.getSummary(params);
    } finally {
      loading.value = false;
    }
  };

  return {
    videoList,
    summary,
    loading,
    pagination,
    fetchVideoList,
    fetchSummary,
  };
});
