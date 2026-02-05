export interface OrderAnalysis {
  userId?: string;
  userName?: string;
  date?: string;
  totalAmount: number;
  totalCommission: number;
  orderCount: number;
  avgOrderAmount: number;
  conversionRate?: number;
}

export interface ConversionRate {
  totalPlays: number;
  totalOrders: number;
  rate: number;
}

export interface AnalysisQueryParams {
  userId?: string;
  startDate?: string;
  endDate?: string;
  dimension?: 'user' | 'time';
  videoId?: string;
}
