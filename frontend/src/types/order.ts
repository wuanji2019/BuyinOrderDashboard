export interface OrderData {
  id: string;
  userName: string;
  orderId: string;
  productId: string;
  productName: string;
  productPrice: number;
  orderAmount: number;
  commission: number;
  orderDate: string;
  orderStatus: "pending" | "paid" | "completed" | "refunded";
  source?: string;
  sourceId?: string;
  videoId?: string;
  createdAt: string;
}

export interface OrderQueryParams {
  startDate?: string;
  endDate?: string;
  orderStatus?: string;
  source?: string;
  videoId?: string;
  page?: number;
  pageSize?: number;
}

export interface OrderSummary {
  totalAmount: number;
  totalCommission: number;
  orderCount: number;
  avgOrderAmount: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
