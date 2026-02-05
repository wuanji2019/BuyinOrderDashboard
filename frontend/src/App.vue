<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from "vue-router";

const route = useRoute();

const navItems = [
  { path: "/", title: "仪表盘", icon: "◈" },
  { path: "/video", title: "视频数据", icon: "◉" },
  { path: "/order", title: "订单数据", icon: "◐" },
  { path: "/analysis", title: "效果分析", icon: "◑" },
];
</script>

<template>
  <div class="app">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-container">
        <div class="brand">
          <div class="brand-mark">
            <span class="brand-icon">◈</span>
          </div>
          <span class="brand-name">出单数据看板</span>
        </div>

        <nav class="nav">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            :class="{ active: route.path === item.path }"
          >
            <span class="nav-item-icon">{{ item.icon }}</span>
            <span class="nav-item-text">{{ item.title }}</span>
          </router-link>
        </nav>
      </div>
    </header>

    <!-- 主内容区域 -->
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 头部导航 */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: linear-gradient(
    180deg,
    rgba(13, 17, 23, 0.95),
    rgba(5, 7, 10, 0.98)
  );
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-subtle);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.brand-mark {
  width: 40px;
  height: 40px;
  background: var(--brand-primary-dim);
  border: 1px solid var(--brand-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-glow);
  transition: all var(--transition-default);
}

.brand-mark:hover {
  box-shadow: 0 0 24px var(--brand-primary-glow);
  transform: translateY(-1px);
}

.brand-icon {
  font-size: 20px;
  color: var(--brand-primary);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.02em;
}

.nav {
  display: flex;
  gap: var(--space-xs);
  padding: var(--space-xs);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  color: var(--text-tertiary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  position: relative;
}

.nav-item-icon {
  font-size: 16px;
}

.nav-item-text {
  font-weight: 500;
  font-size: 13px;
}

.nav-item:hover {
  background: var(--brand-primary-dim);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--brand-primary);
  color: white;
  box-shadow: 0 0 12px var(--brand-primary-glow);
}

.nav-item.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  opacity: 0.5;
}

/* 主内容区 */
.main {
  flex: 1;
  padding: var(--space-xl);
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}
</style>
