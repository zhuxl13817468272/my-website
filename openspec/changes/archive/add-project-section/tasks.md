# Tasks: 项目展示区实施任务

## 概述

分阶段实施项目展示区，每个 Phase 完成后等待确认。

---

## Phase 1：创建项目数据与类型

### Task 1.1：定义 Project 类型

**文件**：`src/components/Projects/types.ts`

- 定义 `Project` 接口
- 定义 `ProjectCardProps` 接口
- 定义 `ProjectSectionProps` 接口

**预计时间**：10 分钟

### Task 1.2：创建示例项目数据

**文件**：`src/components/Projects/data.ts`

- 创建 4 个示例项目数据
- 包含 screenshot（使用占位图）、name、description、githubUrl
- 确保数据结构与接口一致

**预计时间**：10 分钟

---

## Phase 2：创建 ProjectCard 组件

### Task 2.1：实现 ProjectCard 基础结构

**文件**：`src/components/Projects/ProjectCard.tsx`

- 创建 `article` 元素作为卡片容器
- 添加 `group` class 支持 hover 效果
- 实现截图、名称、简介区域

**预计时间**：15 分钟

### Task 2.2：实现 GitHub 链接

**文件**：`src/components/Projects/ProjectCard.tsx`

- 添加 GitHub 图标 + 文字链接
- 设置 `target="_blank" rel="noopener"`
- hover 颜色效果

**预计时间**：10 分钟

### Task 2.3：实现 Hover 微特效

**文件**：`src/components/Projects/ProjectCard.tsx`

- 添加卡片上浮：`group-hover:-translate-y-1`
- 添加阴影加深：`group-hover:shadow-xl`
- 添加图片放大：`group-hover:scale-105`
- 添加边框发光：`group-hover:border-primary/50`
- 设置过渡时间：`transition-all duration-300`

**预计时间**：10 分钟

---

## Phase 3：创建 ProjectSection 组件

### Task 3.1：实现网格布局

**文件**：`src/components/Projects/ProjectSection.tsx`

- 创建容器，设置内边距
- 实现响应式网格：`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- 设置最大宽度

**预计时间**：15 分钟

### Task 3.2：集成 ProjectCard

**文件**：`src/components/Projects/ProjectSection.tsx`

- 遍历项目数据，渲染 ProjectCard
- 传入单个 project 作为 props

**预计时间**：10 分钟

### Task 3.3：创建导出入口

**文件**：`src/components/Projects/index.ts`

- 导出 ProjectSection
- 导出 ProjectCard
- 导出所有类型定义
- 导出项目数据

**预计时间**：5 分钟

---

## Phase 4：集成到 App

### Task 4.1：移除 Hero 中的 projects 占位

**文件**：`src/components/Hero/HeroSection.tsx`

- 删除 `<section id="projects" className="absolute bottom-0 ...">` 占位元素
- 保留 `#contact` 占位（联系人在下方）

**预计时间**：5 分钟

### Task 4.2：集成 ProjectSection 到 App

**文件**：`src/App.tsx`

- 引入 ProjectSection 和项目数据
- 在 HeroSection 下方添加 ProjectSection
- 确保 CTA 按钮锚点 `#projects` 能正确跳转

**预计时间**：10 分钟

---

## Phase 5：测试与验证

### Task 5.1：布局测试

**操作**：
- 验证移动端 1 列布局
- 验证平板 2 列布局
- 验证桌面 3 列布局
- 验证卡片间距

**预计时间**：10 分钟

### Task 5.2：交互测试

**操作**：
- 验证 hover 微特效（上浮、阴影、放大、边框）
- 验证 GitHub 链接新窗口打开
- 验证图片懒加载

**预计时间**：10 分钟

### Task 5.3：视觉测试

**操作**：
- 验证亮/暗模式颜色
- 验证文本截断（line-clamp-3）
- 验证卡片圆角和阴影

**预计时间**：10 分钟

---

## 任务依赖图

```
Phase 1 (数据与类型)
├── Task 1.1 → Task 1.2

Phase 2 (ProjectCard)
├── Task 2.1 → Task 2.2 → Task 2.3

Phase 3 (ProjectSection)
├── Task 3.1 → Task 3.2 → Task 3.3

Phase 4 (集成)
├── Task 4.1 → Task 4.2

Phase 5 (测试)
├── Task 5.1
├── Task 5.2
└── Task 5.3
```

---

## 实施顺序

1. **Phase 1** → 完成后等待确认
2. **Phase 2** → 完成后等待确认
3. **Phase 3** → 完成后等待确认
4. **Phase 4** → 完成后等待确认
5. **Phase 5** → 完成后整个变更结束