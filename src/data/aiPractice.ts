import type { AiPractice } from '@/types'

export const aiPractices: AiPractice[] = [
  {
    id: 1,
    title: 'Jira Bug 单自动拉取与修复闭环',
    description:
      '做一个 jira-bug-fix Skill，给 AI 一个 XXZS 单号即可自动拉取 bug 详情、定位代码、修复并叠加 page-patch 自检，把线上 bug 修复编成可复用流程。',
    date: '2026-07-05',
    meta: 'Bug 闭环',
    category: 'AI Coding',
    coverColor: '#dc2626',
    coverLabel: 'Jira 闭环',
    tools: ['Claude Code', 'jira-bug-fix', 'Jira', 'page-patch'],
    scenario: '线上 Bug 从拉单到修复自检的闭环',
    notes: `## 实践背景

项目用 Jira(XXZS) 跟踪 bug，做了一个 jira-bug-fix Skill，给 AI 一个 Jira 单号（如 XXZS-1234），自动拉取 bug 详情、定位代码、修复并自检。

## 闭环流程

- **拉单**：jira-bug-fix 根据 XXZS 单号拉取 bug 描述、复现步骤和相关模块
- **定位**：结合模块地图和 triage 关键词定位到具体代码位置
- **修复**：按 bug 类型选择修复策略
- **自检**：叠加 page-patch 自检联动 / 空态 / 权限 / 契约，避免改一处漏一处

## 收获

- Bug 修复从「读单 -> 找代码 -> 改 -> 自测」的手动流程变成 Skill 编排
- 平均修复周期控制在 24 小时内，累计闭环工单和紧急 bug 120+
- 自检环节降低回归风险，修一个 bug 不再带出新问题`,
  },
  {
    id: 2,
    title: 'data-testid + Playwright E2E 测试体系',
    description:
      '前端通过 data-testid 命名规范 + 自动提取 testid 文档 + Playwright 三层 E2E + Playwright MCP 浏览器自动化，让 AI 生成的代码天然可测、可自动验证。',
    date: '2026-07-10',
    meta: '测试自动化',
    category: '工具链',
    coverColor: '#0ea5e9',
    coverLabel: 'E2E',
    tools: ['Playwright', 'data-testid', 'Playwright MCP', 'E2E'],
    scenario: 'AI 生成代码与自动化测试协同',
    notes: `## 实践背景

项目测试由测试同学独立项目维护，前端这边通过 data-testid 规范 + Playwright E2E + Playwright MCP 浏览器自动化，让 AI 生成的代码可直接被自动化测试定位和验证。

## data-testid 规范

- **必加元素**：可点击 / 可输入 / 可断言元素必加 data-testid，命名「模块-类型-名称」
- **封装组件透传**：列表项用业务字段拼（row.id），禁止只用 index
- **自动提取**：组件生成完成后自动提取 testid 输出到 test-cases/*.md，沉淀 164 个测试用例文档
- **生产剥离**：生产构建自动剥离 testid，不影响线上体积

## Playwright E2E 三层

- **smoke**：基础冒烟
- **critical**：关键链路（激活、重置密码等）
- **mutation**：变异测试（菜单 / 角色 / 教师 / 用户管理）
- 配套 helpers 封装登录、菜单、角色权限等通用操作

## Playwright MCP

- 用 .playwright-mcp 让 AI 直接驱动浏览器验证交互，闭环「生成 -> 验证」

## 收获

- testid 规范让 AI 产出天然可测，前后端测试协作顺畅
- MCP 让 AI 能自己验证生成结果，减少人工来回`,
  },
  {
    id: 3,
    title: '项目级 AI 工作流编排：CLAUDE.md + 最佳实践',
    description:
      '维护 CLAUDE.md 项目指南和 CLAUDE_BEST_PRACTICES.md 标准工作流，把项目架构、约定、质量约束和新建 / 改页流程都固化下来，让团队用 AI 的方式一致可复现。',
    date: '2026-07-15',
    meta: '工作流编排',
    category: 'AI Coding',
    coverColor: '#6366f1',
    coverLabel: '工作流',
    tools: ['Claude Code', 'CLAUDE.md', 'feature-workflow', 'page-patch'],
    scenario: '用项目级指南和标准工作流统一 AI 编码节奏',
    notes: `## 实践背景

为了让 AI 编码在团队里行为一致、可复现，维护了 CLAUDE.md 项目指南和 CLAUDE_BEST_PRACTICES.md 工作流，把项目架构、约定、质量约束和标准流程都固化下来。

## 项目级指南（CLAUDE.md）

- 项目概述、开发命令、目录结构、核心架构（HTTP 客户端、认证、路由、自动导入）
- 路径别名、SCSS 变量、提交规范、Pre-commit 钩子约定
- 生成代码必须遵守的质量约束（基于 612 条 Bug 复盘）

## 标准工作流

- **新建**：用对应 Skill 生成 -> 浏览器手动验证 -> code-review -> 手动提交
- **改已有页**：page-patch 定位分类改动 -> 验证联动 / 空态 -> 可选 code-review -> 提交
- **完整功能**：feature-workflow 自动串联 需求解析 -> UI 开发 -> 联调（可选）-> 代码审查

## 收获

- AI 有了项目上下文后产出质量明显提升，不再生成脱离项目约定的代码
- 标准流程让团队每个人用 AI 的方式一致，review 成本下降`,
  },
  {
    id: 4,
    title: '基于 612 条 Bug 复盘的 AI 代码质量约束',
    description:
      '统计项目 612 条历史 Bug，按类别归因后把高频问题（权限、导入、图表、联动）提炼成 checklist 嵌入 Skill，让 AI 生成代码默认满足，不靠人记忆。',
    date: '2026-07-18',
    meta: '质量约束',
    category: 'AI Coding',
    coverColor: '#f59e0b',
    coverLabel: 'Bug 复盘',
    tools: ['Claude Code', 'Bug 复盘', 'Checklist', 'code-review'],
    scenario: '把历史 Bug 转化为 AI 生成代码的默认质量底线',
    notes: `## 实践背景

统计项目 612 条历史 Bug，按类别归因发现高度集中在四类：权限 / 角色 22.4%、导入 / 上传 22.4%、UI / 图表 22.2%、状态联动 7.8%。把这些高频 Bug 提炼成 checklist 嵌入 Skill，让 AI 生成代码时默认满足，不靠人记忆。

## 四类高频 Bug 防御

- **权限 / 角色（22.4%）**：数据范围接角色 scope、无权限入口在路由层隐藏、用户类型切换清空上一类型字段
- **导入 / 上传（22.4%）**：文件变更清空校验结果、提交前校验 rawFile、错误行去重、非模板 / 空文件前端友好提示
- **UI / 图表（22.2%）**：无数据显示 el-empty、ECharts 无数据不渲染空 series、tooltip 单位 / 百分比对齐、长文本不撑破布局
- **状态联动（7.8%）**：年级变更重置班级、学年学期变更重拉数据、清空筛选恢复默认 query

## 落地方式

- 抽出 permission-scope-checklist、chart-checklist 作为跨 Skill 共享清单
- page-generator / page-patch / vue-component-generator / code-review 引用并逐条勾选
- code-review 新增「历史高频 Bug 防御」审查维度

## 收获

- 把团队踩过的坑沉淀成 AI 的默认行为，Bug 在生成阶段就被拦截
- 质量约束从「口头提醒」变成「Skill 内置」，新人也能产出符合规范的代码`,
  },
  {
    id: 5,
    title: 'Claude Code Skills 技能包体系：9 个自定义 Skill',
    description:
      '把高频开发动作固化成 9 个自定义 Claude Code Skill，覆盖端到端编排、组件 / 页面 / API / 图表 / 导入弹窗生成、增量改页、Jira bug 修复和代码审查，自然语言描述需求即可自动触发。',
    date: '2026-07-22',
    meta: '技能包体系',
    category: 'Prompt 沉淀',
    coverColor: '#10b981',
    coverLabel: 'Skills',
    tools: ['Claude Code', 'SKILL.md', 'feature-workflow', 'code-review'],
    scenario: '小学综素项目日常开发与团队协作',
    notes: `## 实践背景

小学综素是区级重点教育政务项目，把高频开发动作固化成 9 个自定义 Claude Code Skill，自然语言描述需求即可自动触发，团队每个人都能复用同一套 AI 开发能力。

## 9 个 Skill 分工

- **feature-workflow**：端到端编排（需求 -> UI -> 联调 -> 审查）
- **vue-component-generator**：Vue 3 组件 / 页面（含页面拆分约定）
- **page-generator**：列表 / 管理页（query 只读 + crud 弹框拆分）
- **page-patch**：增量改已有页（联动 / 空态 / 权限 / 契约自检）
- **api-module-creator**：API 模块（Swagger / Markdown / 对话输入）
- **import-dialog-generator**：批量导入弹窗（含 Bug 防御）
- **chart-generator**：ECharts 图表（基于 baseChart，含 Bug 防御）
- **jira-bug-fix**：从 Jira(XXZS) 拉 bug 单并修复
- **code-review**：代码审查（规范、安全、性能）

## Skill 联动与选用决策

- 组件生成遇「搜索 + 表格 + 分页」自动转 page-generator；遇图表转 chart-generator
- 改已有页走 page-patch；有 Jira 单号先 jira-bug-fix 再叠加 page-patch 自检
- 用决策表区分 page / component / store / patch 场景，避免选错 Skill

## 持续演进

- 从 11 个瘦身到 9 个：把机械低频的 router / pinia generator 折叠为 reference 文档
- 提取共享 checklist（权限、图表）让多个 Skill 复用，约束不靠 prompt 记忆
- 每个 Skill 的 SKILL.md frontmatter 是权威描述，README 为选用决策权威源`,
  },
]
