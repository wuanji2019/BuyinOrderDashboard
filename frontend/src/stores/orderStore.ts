import { defineStore } from 'pinia';
import { ref } from 'vue';
import { orderApi } from '@/api/order';
import type { OrderData, OrderQueryParams, OrderSummary } from '@/types/order';

export const useOrderStore = defineStore('order', () => {
  const orderList = ref<OrderData[]>([]);
  const summary = ref<OrderSummary | null>(null);
  const loading = ref(false);
  const pagination = ref({ page: 1, pageSize: 20, total: 0 });

  const fetchOrderList = async (params: OrderQueryParams) => {
    loading.value = true;
    try {
      const res = await orderApi.getList(params);
      orderList.value = res.data;
      pagination.value = { page: res.page, pageSize: res.pageSize, total: res.total };
    } finally {
      loading.value = false;
    }
  };

  const fetchSummary = async (params: OrderQueryParams) => {
    loading.value = true;
    try {
      summary.value = await orderApi.getSummary(params);
    } finally {
      loading.value = false;
    }
  };

  return {
    orderList,
    summary,
    loading,
    pagination,
    fetchOrderList,
    fetchSummary,
  };
});
