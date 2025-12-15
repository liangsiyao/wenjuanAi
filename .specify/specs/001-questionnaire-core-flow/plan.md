# 实施计划：问卷核心流程
**分支**：`001-questionnaire-core-flow` | **日期**：2025-12-15 | **规范**：[链接](spec.md)
**输入**：来自`.specify/specs/001-questionnaire-core-flow/spec.md`的特征规范
## 摘要
实现一个基于Next.js的问卷创建和管理系统。主要功能包括使用Tailwind CSS构建的生动用户界面、通过LocalStorage实现本地数据持久化，以及一个使用`canvas-confetti`库制作带有五彩纸屑动画的“成功”页面。
## 技术背景
**语言/版本**：TypeScript 5.x / Node 18+
**主要依赖库**：Next.js 14（应用路由器）、Tailwind CSS、Framer Motion、canvas-confetti
**存储方式**：浏览器本地存储（无后端）
**测试**：手动测试（根据最小可行产品（MVP）范围）
**目标平台**：网页（响应式）
**项目类型**：Web应用程序
**性能目标**：加载时间小于1秒，动画帧率达到60帧
**约束条件**：支持离线操作（使用本地数据），“充满活力”的设计
## 合规性检查
*GATE：必须在第0阶段研究之前通过。在第1阶段设计后进行复核。*
* **本地数据与隐私优先**：已通过。该计划仅使用`localStorage`。
* **以用户为中心的简洁性**：通过。用户界面（UI）注重简洁的流程（创建 -> 成功 -> 列表）。动画增添了用户所期望的愉悦感。
* **模块化架构**：通过。组件（`QuestionnaireList`、`StorageService`）已分离。
## 项目结构
### 文档（此功能）
```text
.specify/specs/001-问卷核心流程/
├─ plan.md              # 此文件
├─ research.md          # 分阶段输出
├─ data-model.md # 分阶段输出
├─ quickstart.md # 分阶段输出
└── 检查清单/
    └── requirements.md
```
### 源代码（仓库根目录）
```text
src/
├─ app/
│   ├─ page.tsx             # 列表视图
│   ├─ create/
│   │   └── page.tsx         # 创建表单
│   └── success/
│       └── page.tsx         # 成功 + 动画
├─ 组件/
│   ├─ QuestionnaireList.tsx # 列表项
│   └── ui/                  # 可复用的UI元素（按钮、卡片）
├─ services/
│   └── storage.ts           # LocalStorage 包装器
├─ types/
│   └── index.ts             # 领域模型
└── lib/
    └── utils.ts             # Tailwind 辅助函数
```
**结构决策**：采用标准的Next.js应用路由结构。将`services/storage.ts`单独分离出来，确保数据层模块化且可测试（可模拟）。
## 复杂性跟踪
未发现违规行为。架构简单且符合宪法。
## 扩展功能
- [ ] **Task 4.1**: 安装 `xlsx` 或 `exceljs` 依赖库。
- [ ] **Task 4.2**: 实现后端导出服务 `ExportService`，需遵循 `@spec.md` 2.5 节定义的列格式。
- [ ] **Task 4.3**: 在前端添加“导出按钮”并对接 API。
