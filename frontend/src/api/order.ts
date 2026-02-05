import request from "./request";
import type {
  OrderData,
  OrderQueryParams,
  OrderSummary,
  PaginatedResponse,
} from "@/types/order";

export const orderApi = {
  getList(params: OrderQueryParams): Promise<PaginatedResponse<OrderData>> {
    return request.get("/order", { params });
  },

  getDetail(id: string): Promise<OrderData> {
    return request.get(`/order/${id}`);
  },

  getSummary(params: OrderQueryParams): Promise<OrderSummary> {
    return request.get("/order/summary", { params });
  },

  getProductOrder(
    productId: string,
    params: OrderQueryParams,
  ): Promise<PaginatedResponse<OrderData>> {
    return request.get(`/order/product/${productId}`, { params });
  },
};
