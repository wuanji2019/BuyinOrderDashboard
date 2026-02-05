import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('@/views/Dashboard.vue'),
      meta: { title: '仪表盘' },
    },
    {
      path: '/video',
      name: 'VideoPlay',
      component: () => import('@/views/VideoPlay.vue'),
      meta: { title: '视频播放数据' },
    },
    {
      path: '/order',
      name: 'OrderData',
      component: () => import('@/views/OrderData.vue'),
      meta: { title: '出单数据' },
    },
    {
      path: '/analysis',
      name: 'OrderAnalysis',
      component: () => import('@/views/OrderAnalysis.vue'),
      meta: { title: '出单效果分析' },
    },
  ],
});

export default router;
