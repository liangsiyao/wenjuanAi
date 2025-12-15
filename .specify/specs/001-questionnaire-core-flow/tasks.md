# 任务：问卷核心流程
**输入**：来自`.specify/specs/001-questionnaire-core-flow/`的设计文档
**先决条件**：plan.md（必需）、spec.md（用户故事必需）、research.md、data-model.md
**测试**：按照plan.md中的决定，采用手动测试策略。
**组织结构**：任务按用户故事进行分组，以便每个故事能够独立实施和测试。
## 格式：`[ID] [P?] [故事] 描述`
- **[P]**: 可并行运行（不同文件，无依赖）
- **[Story]**: 此任务属于哪个用户故事（例如，US1、US2、US3）
- 在描述中包含确切的文件路径
## 第一阶段：设置（共享基础设施）
**目的**：项目启动与基本架构
- [x] T001 在`src/app`目录下使用TailwindCSS初始化Next.js项目
- [x] T002 [P] 安装`framer-motion`、`canvas-confetti`和`lucide-react`
- [x] T003 [P] 在`src/app/globals.css`中为Vibrant主题配置全局CSS变量
- [x] T004 [P] 创建`src/lib/utils.ts`文件，用于合并Tailwind类
---
## 第二阶段：基础（阻塞先决条件）
**目的**：在实现任何用户故事之前，必须完成的核心基础设施
**⚠️ 关键**：在此阶段完成之前，不得开始任何用户故事的工作
- [x] T005 在 `src/types/index.ts` 中定义 `Questionnaire` 和 `Question` 接口
- [x] T006 在 `src/services/storage.ts` 中实现 `LocalStorage` 包装服务
- [x] T007 [P] 在 `src/components/ui/` 目录中创建可复用的 `Card` 和 `Button` 组件（可选，可以先内联）
**检查点**：基础已就绪 - 现在可以并行开始用户故事的实施
---
## 第三阶段：用户故事1 - 创建问卷（优先级：P1）🎯 最小可行产品（MVP）
**目标**：用户可以创建一个包含标题和问题的新问卷。
**独立测试**：验证创建问卷后是否会将其添加到`localStorage`中。
### 用户故事1的实现
- [x] T008 [US1] 在 `src/app/create/page.tsx` 中创建创建表单页面布局
- [x] T009 [US1] 在`src/app/create/page.tsx`中实现双模式问题添加器（文本/选择题）
- [x] T010 [US1] 在`src/app/create/page.tsx`中，表单提交时集成`StorageService.addQuestionnaire`
- [x] T011 [US1] 在 `src/app/create/page.tsx` 中添加表单验证（标题为必填项）
**检查点**：至此，用户故事1应已完全具备功能，并能独立进行测试
---
## 第四阶段：用户故事2 - 删除问卷（优先级：P1）
**目标**：用户可以管理和删除问卷。
**独立测试**：验证删除项目会将其从`localStorage`和用户界面（UI）中移除。
### 用户故事2的实现
- [x] T012 [P] [US2] 在 `src/components/QuestionnaireList.tsx` 中实现 `QuestionnaireList` 组件
- [x] T013 [US2] 在 `src/components/QuestionnaireList.tsx` 中集成 `StorageService.getQuestionnaires` 以获取数据
- [x] T014 [US2] 在`src/components/QuestionnaireList.tsx`中实现带有确认功能的删除按钮
- [x] T015 [US2] 在`src/app/page.tsx`中将`QuestionnaireList`集成到仪表板中
**检查点**：至此，用户故事1和用户故事2都应能独立运行
---
## 第五阶段：用户故事3 - 鼓励动画（优先级：P2）
**目标**：成功后触发“大”动画。
**独立测试**：验证页面成功加载时动画是否触发。
### 用户故事3的实现
- [x] T016 [US3] 在`src/app/success/page.tsx`中创建成功页面
- [x] T017 [US3] 在 `src/app/success/page.tsx` 文件中，实现 `canvas-confetti` 触发器在挂载时的调用
- [x] T018 [US3] 在 `src/app/success/page.tsx` 中添加“返回首页”按钮（无自动重定向）
**检查点**：所有用户故事现在应能独立运行
---
## 第6阶段：润色与跨领域关注点
**目的**：影响多个用户故事的改进
- [x] T019 [P] 使用`framer-motion`布局过渡来增强`QuestionnaireList`
- [x] T020 [P] 将玻璃态设计风格应用于`src/app/create/page.tsx`和`src/components/QuestionnaireList.tsx`
- [x] T021 对`quickstart.md`进行最终手动验证

---

## 第7阶段：数据导出 (Data Export)
**目的**：允许用户导出Excel格式的问卷数据
- [x] T022 安装 `xlsx` 依赖
- [x] T023 [P] 创建后端API路由 `src/app/api/export/route.ts` 处理Excel生成
- [x] T024 在列表页 `src/components/QuestionnaireList.tsx` 集成导出按钮并对接API

---
## 依赖项与执行顺序
### 阶段依赖关系
- **设置（第1阶段）**：无依赖 - 可立即开始
- **基础阶段（第2阶段）**：取决于设置完成情况 - 冻结所有用户故事
- **用户故事（第3阶段+）**：所有用户故事都依赖于基础阶段的完成情况
  - 用户故事可以并行进行（如果人员配备充足）
  - 或者按优先级顺序依次进行（P1 → P2 → P3）
- **波兰语（最终阶段）**：取决于所有期望的用户故事是否完成
### 用户故事依赖关系
- **用户故事1（P1）**：可在基础阶段（第2阶段）后开始 - 不依赖于其他故事
- **用户故事2（P1）**：可在基础阶段（第2阶段）后开始 - 与US1的实施无关
- **用户故事3（P2）**：可在基础阶段（第2阶段）后开始 - 技术上独立，但逻辑上遵循用户故事1的流程
### 并行机会
- 设置中的T002、T003、T004
- T012（列表用户界面）和T008（创建用户界面）可以并行运行
- T016（成功页面）可以独立于表单逻辑构建