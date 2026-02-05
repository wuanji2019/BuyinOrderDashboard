<script setup lang="ts">
import { useVideoStore } from '@/stores/videoStore';
import { useOrderStore } from '@/stores/orderStore';

const videoStore = useVideoStore();
const orderStore = useOrderStore();

videoStore.fetchSummary({});
orderStore.fetchSummary({});
</script>

<template>
  <div class="dashboard">
    <!-- 指标卡片 -->
    <section class="metrics">
      <div class="metric-card">
        <div class="metric-icon" style="background: var(--brand-primary-dim)">
          <span>◈</span>
        </div>
        <div class="metric-content">
          <span class="metric-label">视频播放总量</span>
          <span class="metric-value">{{ videoStore.summary?.videoCount || 0 }}</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: var(--success-dim)">
          <span>◐</span>
        </div>
        <div class="metric-content">
          <span class="metric-label">出单总额</span>
          <span class="metric-value">¥{{ orderStore.summary?.totalAmount?.toFixed(2) || '0.00' }}</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: var(--warning-dim)">
          <span>◑</span>
        </div>
        <div class="metric-content">
          <span class="metric-label">订单数量</span>
          <span class="metric-value">{{ orderStore.summary?.orderCount || 0 }}</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: var(--info-dim)">
          <span>◒</span>
        </div>
        <div class="metric-content">
          <span class="metric-label">平均客单价</span>
          <span class="metric-value">¥{{ orderStore.summary?.avgOrderAmount?.toFixed(2) || '0.00' }}</span>
        </div>
      </div>
    </section>

    <!-- 统计详情 -->
    <section class="stats">
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-icon">◉</span>
          <span class="stat-title">视频播放统计</span>
        </div>
        <div class="stat-body">
          <div class="stat-row">
            <span class="stat-key">总播放时长</span>
            <span class="stat-val">{{ videoStore.summary?.totalPlayDuration || 0 }}秒</span>
          </div>
          <div class="stat-row">
            <span class="stat-key">总播放次数</span>
            <span class="stat-val">{{ videoStore.summary?.totalPlayCount || 0 }}</span>
          </div>
          <div class="stat-row">
            <span class="stat-key">平均完播率</span>
            <span class="stat-val highlight">{{ videoStore.summary?.avgCompleteRate?.toFixed(2) || '0.00' }}%</span>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-icon">◐</span>
          <span class="stat-title">出单统计</span>
        </div>
        <div class="stat-body">
          <div class="stat-row">
            <span class="stat-key">佣金总额</span>
            <span class="stat-val highlight">¥{{ orderStore.summary?.totalCommission?.toFixed(2) || '0.00' }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

/* 指标卡片 */
.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.metric-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  transition: all var(--transition-default);
  position: relative;
  overflow: hidden;
}

.metric-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--brand-primary), transparent);
  opacity: 0;
  transition: opacity var(--transition-default);
}

.metric-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-floating);
  transform: translateY(-4px);
}

.metric-card:hover::before {
  opacity: 1;
}

.metric-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.metric-icon span {
  font-size: 24px;
  color: var(--text-primary);
}

.metric-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.metric-label {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

.metric-value {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  text-shadow: 0 0 30px var(--brand-primary-glow);
}

/* 统计卡片 */
.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.stat-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.stat-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
}

.stat-icon {
  font-size: 20px;
  color: var(--brand-primary);
}

.stat-title {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.9375rem;
}

.stat-body {
  padding: var(--space-md) 0;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--border-subtle);
  transition: background var(--transition-fast);
}

.stat-row:hover {
  background: var(--bg-elevated);
}

.stat-row:last-child {
  border-bottom: none;
}

.stat-key {
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.stat-val {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--text-primary);
  font-size: 1rem;
}

.stat-val.highlight {
  color: var(--brand-primary);
  text-shadow: 0 0 20px var(--brand-primary-glow);
}

/* 响应式 */
@media (max-width: 1200px) {
  .metrics {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
