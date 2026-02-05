import request from './request';
import type { OrderAnalysis, ConversionRate, AnalysisQueryParams } from '@/types/analysis';

export const analysisApi = {
  getOrderEffectiveness(params: AnalysisQueryParams): Promise<OrderAnalysis[]> {
    return request.get('/analysis/order-effectiveness', { params });
  },

  getConversionRate(params: AnalysisQueryParams): Promise<ConversionRate> {
    return request.get('/analysis/conversion-rate', { params });
  },
};
