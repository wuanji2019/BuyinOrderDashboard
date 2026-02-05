import { defineStore } from "pinia";
import { ref } from "vue";

export const useFilterStore = defineStore("filter", () => {
  const userId = ref<string>();
  const startDate = ref<string>();
  const endDate = ref<string>();
  const orderStatus = ref<string>();
  const dimension = ref<"user" | "time">("user");

  const reset = () => {
    userId.value = undefined;
    startDate.value = undefined;
    endDate.value = undefined;
    orderStatus.value = undefined;
    dimension.value = "user";
  };

  const toQueryParams = () => ({
    userId: userId.value,
    startDate: startDate.value,
    endDate: endDate.value,
    orderStatus: orderStatus.value,
  });

  const toAnalysisParams = () => ({
    userId: userId.value,
    startDate: startDate.value,
    endDate: endDate.value,
    dimension: dimension.value,
  });

  return {
    userId,
    startDate,
    endDate,
    orderStatus,
    dimension,
    reset,
    toQueryParams,
    toAnalysisParams,
  };
});
