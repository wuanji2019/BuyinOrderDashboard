<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { analysisApi } from "@/api/analysis";
import type {
  AnalysisQueryParams,
  OrderAnalysis,
  ConversionRate,
} from "@/types/analysis";

const filters = ref<AnalysisQueryParams>({ dimension: "user" });
const analysisData = ref<OrderAnalysis[]>([]);
const conversionRate = ref<ConversionRate | null>(null);
const loading = ref(false);

const handleSearch = async () => {
  loading.value = true;
  try {
    analysisData.value = await analysisApi.getOrderEffectiveness(filters.value);
    conversionRate.value = await analysisApi.getConversionRate(filters.value);
  } catch (error) {
    console.error("Error fetching analysis data:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  handleSearch();
});

const dimensionLabel = computed(() => {
  return filters.value.dimension === "user" ? "用户" : "时间";
});
</script>

<template>
  <div class="order-analysis">
    <!-- 筛选表单 -->
    <el-card class="filter-card">
      <div class="filter-header">
        <span class="filter-icon">◇</span>
        <span class="filter-title">效果分析</span>
      </div>
      <el-form :model="filters" inline label-width="100px" class="filter-form">
        <el-form-item label="分析维度">
          <el-radio-group v-model="filters.dimension">
            <el-radio-button value="user">用户维度</el-radio-button>
            <el-radio-button value="time">时间维度</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="用户ID">
          <el-input
            v-model="filters.userId"
            placeholder="请输入用户ID"
            clearable
          />
        </el-form-item>
        <el-form-item label="开始日期">
          <el-date-picker
            v-model="filters.startDate"
            type="date"
            placeholder="选择开始日期"
            value-format="YYYY-MM-DD"
            clearable
          />
        </el-form-item>
        <el-form-item label="结束日期">
          <el-date-picker
            v-model="filters.endDate"
            type="date"
            placeholder="选择结束日期"
            value-format="YYYY-MM-DD"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">分析</el-button>
          <el-button
            @click="
              () => {
                filters = { dimension: 'user' };
                handleSearch();
              }
            "
            >重置</el-button
          >
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 转化率分析 -->
    <section class="metrics" v-if="conversionRate">
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--brand-primary-dim)">
          ◉
        </div>
        <div class="metric-info">
          <span class="metric-label">总播放次数</span>
          <span class="metric-value">{{ conversionRate.totalPlays }}</span>
        </div>
      </div>
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--success-dim)">◐</div>
        <div class="metric-info">
          <span class="metric-label">总订单数</span>
          <span class="metric-value">{{ conversionRate.totalOrders }}</span>
        </div>
      </div>
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--info-dim)">◒</div>
        <div class="metric-info">
          <span class="metric-label">转化率</span>
          <span class="metric-value highlight"
            >{{ conversionRate.rate.toFixed(2) }}%</span
          >
        </div>
      </div>
    </section>

    <!-- 效果分析表格 -->
    <el-card class="table-card">
      <div class="table-header">
        <span class="table-icon">◑</span>
        <span class="table-title">{{ dimensionLabel }}出单效果分析</span>
      </div>
      <el-table :data="analysisData" v-loading="loading" stripe>
        <el-table-column
          prop="userId"
          label="用户ID"
          width="150"
          v-if="filters.dimension === 'user'"
        />
        <el-table-column
          prop="userName"
          label="用户名称"
          width="150"
          v-if="filters.dimension === 'user'"
        />
        <el-table-column
          prop="date"
          label="日期"
          width="150"
          v-if="filters.dimension === 'time'"
        />
        <el-table-column prop="totalAmount" label="订单总额" width="150">
          <template #default="{ row }">
            ¥{{ row.totalAmount.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="totalCommission" label="佣金总额" width="150">
          <template #default="{ row }">
            ¥{{ row.totalCommission.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数量" width="120" />
        <el-table-column prop="avgOrderAmount" label="平均客单价" width="150">
          <template #default="{ row }">
            ¥{{ row.avgOrderAmount.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="conversionRate" label="转化率" width="120">
          <template #default="{ row }">
            <span
              v-if="row.conversionRate !== undefined"
              class="conversion-rate"
            >
              {{ row.conversionRate.toFixed(2) }}%
            </span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.order-analysis {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.filter-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
}

.filter-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--border-subtle);
}

.filter.filter-icon {
  font-size: 18px;
  color: var(--brand-primary);
}

.filter-title {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.9375rem;
}

.filter-form {
  padding: var(--space-lg) var(--space-lg) var(--space-md);
}

/* 汇总指标 */
.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.metric-item {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  display: flex;
  align-items: center;
  gap: var(--space-md);
  transition: all var(--transition-default);
  position: relative;
  overflow: hidden;
}

.metric-item::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--brand-primary),
    transparent
  );
  opacity: 0;
  transition: opacity var(--transition-default);
}

.metric-item:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-floating);
  transform: translateY(-4px);
}

.metric-item:hover::before {
  opacity: 1;
}

.metric-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 22px;
  color: var(--text-primary);
}

.metric-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.metric-label {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

.metric-value {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  text-shadow: 0 0 20px var(--brand-primary-glow);
}

.metric-value.highlight {
  color: var(--brand-primary);
  font-size: 1.75rem;
}

.conversion-rate {
  color: var(--brand-primary);
  font-weight: 600;
}

/* 表格卡片 */
.table-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
}

.table-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--border-subtle);
}

.table-icon {
  font-size: 18px;
  color: var(--brand-primary);
}

.table-title {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.9375rem;
}

/* 覆盖 Element Plus 样式 */
:deep(.el-table) {
  background: transparent;
}

:deep(.el-table__body-wrapper) {
  background: transparent;
}

:deep(.el-table th.el-table__cell) {
  background: var(--bg-elevated) !important;
}

:deep(.el-table td.el-table__cell) {
  background: transparent !important;
}

:deep(
  .el-table--strip .el-table__body tr.el-table__row--striped td.el-table__cell
) {
  background: var(--bg-elevated) !important;
}

:deep(.el-table__body tr:hover > td.el-table__cell) {
  background: var(--bg-surface) !important;
}

/* 响应式 */
@media (max-width: 1200px) {
  .metrics {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .metrics {
    grid-template-columns: 1fr;
  }

  .filter-form {
    flex-direction: column;
  }
}
</style>
