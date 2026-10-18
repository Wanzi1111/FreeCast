# 新增「Node 实战」后端项目条目 — 设计文档

日期：2026-10-18

## 目标

把本站真实后端 `server/`（Express + SQLite 内容 API）包装成一个新的项目展示条目，加入现有项目列表，角度偏「Node 实战」，体现全栈能力。

## 改动范围

### 1. `src/data/projects.ts` 新增项目条目（id: 21）

- **标题**：偏 Node 实战角度，如「Node 实战：用 Express + SQLite 为作品集打造内容 API」
- **meta**：`Node 后端`
- **category**：`项目`
- **coverColor / coverLabel**：延续现有卡片风格，coverLabel 如「Node API」
- **date**：2026-10-18（当前日期，保持列表日期风格）
- **description**：一句话概括——为静态作品集站点设计并实现内容数据 API
- **showNotes**：沿用现有「项目背景 / 技术亮点 / 我的收获」三段结构：
  - 项目背景：站点从纯静态数据升级为 Express + SQLite 内容 API；前端本地数据兜底，API 可用时自动切换
  - 技术亮点：
    - RESTful 接口设计（`/api/projects`、`/api/ai-practices`，列表 + 详情 + 分类筛选）
    - better-sqlite3 嵌入式数据库
    - seed 脚本直接复用前端 TS 数据源，单一数据源
    - supertest + vitest 接口测试
    - 前端 store 优雅降级策略
  - 我的收获：Node 服务端实战、SQLite 经验、前后端数据契约设计

### 2. `src/stores/portfolio.ts`

`projectOrderByWorkExperience` 数组加入 `21`，放在个人项目区域（数组前部，与 id 20/19 等个人项目相邻），不插入工作经历时间线。

### 3. 重新 seed

在 `server/` 目录运行 `npm run seed` 同步 SQLite 数据。seed 脚本本身读取 projects.ts，无需修改后端代码。

## 明确不做

- 不修改 server/ 任何代码
- 不新建路由或独立板块
- 不改动 ProjectDetail 等组件（完全复用现有展示逻辑）

## 验证

- `npm run build` 通过
- 本地起 server 后 `/api/projects/21` 返回新条目
- 前端项目列表与详情页正常展示新卡片
