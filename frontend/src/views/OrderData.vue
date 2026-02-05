<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useOrderStore } from "@/stores/orderStore";
import type { OrderQueryParams } from "@/types/order";

const orderStore = useOrderStore();
const filters = ref<OrderQueryParams>({});

const handleSearch = () => {
  orderStore.fetchOrderList(filters.value);
  orderStore.fetchSummary(filters.value);
};

onMounted(() => {
  handleSearch();
});

const getStatusType = (status: string) => {
  const map: Record<string, any> = {
    pending: "info",
    paid: "warning",
    completed: "success",
    refunded: "danger",
  };
  return map[status] || "info";
};

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    pending: "待付款",
    paid: "已支付",
    completed: "已完成",
    refunded: "已退款",
  };
  return map[status] || status;
};
</script>

<template>
  <div class="order-data">
    <!-- 筛选表单 -->
    <el-card class="filter-card">
      <div class="filter-header">
        <span class="filter-icon">◇</span>
        <span class="filter-title">数据筛选</span>
      </div>
      <el-form :model="filters" inline label-width="80px" class="filter-form">
        <el-form-item label="订单状态">
          <el-select
            v-model="filters.orderStatus"
            placeholder="请选择状态"
            clearable
          >
            <el-option label="待付款" value="pending" />
            <el-option label="已支付" value="paid" />
            <el-option label="已完成" value="completed" />
            <el-option label="已退款" value="refunded" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源">
          <el-select
            v-model="filters.source"
            placeholder="请选择来源"
            clearable
          >
            <el-option label="视频" value="video" />
            <el-option label="直播" value="live" />
            <el-option label="店铺" value="shop" />
          </el-select>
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
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button
            @click="
              () => {
                filters = {};
                handleSearch();
              }
            "
            >重置</el-button
          >
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 数据汇总 -->
    <section class="metrics">
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--brand-primary-dim)">
          ◐
        </div>
        <div class="metric-info">
          <span class="metric-label">订单总额</span>
          <span class="metric-value"
            >¥{{ orderStore.summary?.totalAmount?.toFixed(2) || "0.00" }}</span
          >
        </div>
      </div>
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--success-dim)">◓</div>
        <div class="metric-info">
          <span class="metric-label">佣金总额</span>
          <span class="metric-value"
            >¥{{
              orderStore.summary?.totalCommission?.toFixed(2) || "0.00"
            }}</span
          >
        </div>
      </div>
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--warning-dim)">◑</div>
        <div class="metric-info">
          <span class="metric-label">订单数量</span>
          <span class="metric-value">{{
            orderStore.summary?.orderCount || 0
          }}</span>
        </div>
      </div>
      <div class="metric-item">
        <div class="metric-icon" style="background: var(--info-dim)">◒</div>
        <div class="metric-info">
          <span class="metric-label">平均客单价</span>
          <span class="metric-value"
            >¥{{
              orderStore.summary?.avgOrderAmount?.toFixed(2) || "0.00"
            }}</span
          >
        </div>
      </div>
    </section>

    <!-- 订单表格 -->
    <el-card class="table-card">
      <div class="table-header">
        <span class="table-icon">◐</span>
        <span class="table-title">订单数据列表</span>
      </div>
      <el-table
        :data="orderStore.orderList"
        v-loading="orderStore.loading"
        stripe
      >
        <el-table-column prop="orderId" label="订单ID" width="180" />
        <el-table-column prop="productId" label="产品ID" width="150" />
        <el-table-column prop="productName" label="产品名称" min-width="200" />
        <el-table-column prop="userName" label="用户名称" width="120" />
        <el-table-column prop="productPrice" label="产品价格" width="120">
          <template #default="{ row }">
            ¥{{ row.productPrice.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="orderAmount" label="订单金额" width="120">
          <template #default="{ row }">
            ¥{{ row.orderAmount.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="commission" label="佣金" width="100">
          <template #default="{ row }">
            ¥{{ row.commission.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="orderStatus" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.orderStatus)">
              {{ getStatusLabel(row.orderStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderDate" label="订单日期" width="120" />
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="filters.page"
          v-model:page-size="filters.pageSize"
          :total="orderStore.pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="handleSearch"
          @size-change="handleSearch"
        />
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.order-data {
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

.filter-icon {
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
  grid-template-columns: repeat(4, 1fr);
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

.pagination {
  padding: var(--space-md) var(--space-lg);
  border-top: 1px solid var(--border-subtle);
  display: flex;
  justify-content: flex-end;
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
  .el-table--strip
    .el-table__body
    tr.el-table__rowater--striped
    td.el-table__cell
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
