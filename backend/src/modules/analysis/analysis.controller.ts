import { Controller, Get, Query } from '@nestjs/common';
import { AnalysisService } from './analysis.service';
import { AnalysisQueryDto, OrderAnalysis, ConversionRate } from './dto/analysis.dto';

@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Get('order-effectiveness')
  analyzeOrderEffectiveness(@Query() query: AnalysisQueryDto): Promise<OrderAnalysis[]> {
    return this.analysisService.analyzeOrderEffectiveness(query);
  }

  @Get('conversion-rate')
  getConversionRate(@Query() query: AnalysisQueryDto): Promise<ConversionRate> {
    return this.analysisService.getConversionRate(query);
  }
}
