# 出单数据看板

一个前后端分离的数据展示应用，用于展示用户视频播放数据、出单数据，并支持多维度筛选分析出单效果。

## 技术栈

- **前端**: Vue 3 + Vite + TypeScript + Pinia + Element Plus
- **后端**: NestJS + TypeORM + SQLite + TypeScript

## 项目结构

```
BuyinOrderDashboard/
├── frontend/                    # Vue 3 前端项目
│   ├── src/
│   │   ├── api/               # API 服务层
│   │   ├── stores/             # 状态管理
│   │   ├── types/              # TypeScript 类型定义
│   │   ├── views/              # 页面组件
│   │   ├── router/             # 路由配置
│   │   └── main.ts
│   ├── package.json
│   └── vite.config.ts
│
└── backend/                     # NestJS 后端项目
    ├── src/
    │   ├── modules/
    │   │   ├── video/           # 视频播放数据模块
    │   │   ├── order/           # 出单数据模块
    │   │   └── analysis/        # 数据分析模块
    │   ├── app.module.ts
    │   └── main.ts
    ├── package.json
    ├── .env
    └── data/                     # SQLite 数据库文件目录
```

## 功能模块

### 1. 视频播放数据
- 展示视频播放列表
- 数据汇总统计
- 支持按用户、平台、时间范围筛选

### 2. 出单数据
- 展示订单列表
- 数据汇总统计
- 支持按用户、状态、来源、时间范围筛选

### 3. 出单效果分析
- **用户维度分析**: 按用户分组统计出单效果
- **时间维度分析**: 按时间分组统计出单趋势
- 转化率计算

## 快速开始

### 1. 后端启动

```bash
cd backend

# 安装依赖
npm install

# 启动开发服务器（使用 SQLite，无需额外配置）
npm run start:dev
```

后端服务将在 http://localhost:3000 启动，数据库文件将自动创建在 `backend/data/` 目录下。

### 2. 前端启动

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务将在 http://localhost:5173 启动

## API 接口

### 视频数据接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /video | 获取视频列表 |
| POST | /video | 创建视频数据 |
| GET | /video/:id | 获取单个视频 |
| GET | /video/summary | 获取视频数据汇总 |
| GET | /video/trend | 获取播放趋势 |
| GET | /video/user/:userId | 获取用户视频数据 |

### 出单数据接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /order | 获取订单列表 |
| POST | /order | 创建订单数据 |
| GET | /order/:id | 获取单个订单 |
| GET | /order/summary | 获取订单数据汇总 |
| GET | /order/user/:userId | 获取用户订单数据 |
| GET | /order/product/:productId | 获取产品订单数据 |

### 数据分析接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /analysis/order-effectiveness | 分析出单效果（支持用户维度、时间维度） |
| GET | /analysis/conversion-rate | 计算转化率 |

## 环境变量

### 后端 (.env)

```env
# 数据库类型（支持 sqlite 或 mysql）
DB_TYPE=sqlite

# SQLite 配置
DB_DATABASE=./data/buyin_order_dashboard.sqlite

# MySQL 配置（可选）
# DB_HOST=localhost
# DB_PORT=3306
# DB_USERNAME=root
# DB_PASSWORD=
# DB_DATABASE=buyin_order_dashboard

# 服务器配置
PORT=3000
```

### 前端 (.env)

```env
VITE_API_BASE_URL=http://localhost:3000
```

## 数据库表结构

### video 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 主键 |
| userId | string | 用户ID |
| userName | string | 用户名称 |
| videoId | string | 视频ID |
| videoTitle | string | 视频标题 |
| playDuration | int | 播放时长（秒） |
| playCount | int | 播放次数 |
| completeRate | float | 完播率（0-100） |
| playDate | date | 播放日期 |
| tags | text | 标签（JSON数组） |

### order 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 主键 |
| userId | string | 用户ID |
| userName | string | 用户名称 |
| orderId | string | 订单ID |
| productId | string | 产品ID |
| productName | string | 产品名称 |
| productPrice | float | 产品价格 |
| orderAmount | float | 订单金额 |
| commission | float | 佣金金额 |
| orderDate | date | 订单日期 |
| orderStatus | string | 订单状态 |
| source | string | 来源 |
| sourceId | string | 来源ID |
| videoId | string | 关联视频ID |
