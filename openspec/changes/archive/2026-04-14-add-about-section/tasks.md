# Tasks: "关于我"区域实施任务

## 概述

分阶段实施"关于我"区域。

---

## Phase 1：创建 AboutSection 组件

### Task 1.1：创建 AboutSection 组件基础结构

**文件**：`src/components/About/AboutSection.tsx`

- 创建 React 函数组件
- 定义 Props 接口
- 实现左右分栏布局（`grid grid-cols-1 lg:grid-cols-2`）
- 设置响应式内边距

**预计时间**：15 分钟

### Task 1.2：实现照片展示区域

**文件**：`src/components/About/AboutSection.tsx`

- 添加照片容器
- 设置圆形样式（`rounded-full w-64 h-64`）
- 添加边框和阴影
- 实现占位图处理

**预计时间**：10 分钟

### Task 1.3：实现右侧文字区域

**文件**：`src/components/About/AboutSection.tsx`

- 添加姓名标题（`text-3xl font-bold`）
- 遍历渲染简介段落（`paragraphs`）
- 设置文字样式（`text-muted-foreground`）

**预计时间**：10 分钟

### Task 1.4：实现品牌标签

**文件**：`src/components/About/AboutSection.tsx`

- 在文字区域下方添加品牌标签
- 设置胶囊样式（`rounded-full bg-primary/10`）
- 显示"赋才空间"

**预计时间**：5 分钟

### Task 1.5：创建导出入口

**文件**：`src/components/About/index.ts`

- 导出 AboutSection 组件
- 导出 Props 类型

**预计时间**：5 分钟

---

## Phase 2：集成到 App

### Task 2.1：集成 AboutSection 到 App

**文件**：`src/App.tsx`

- 引入 AboutSection 组件
- 在 ProjectSection 下方添加 AboutSection
- 配置 Props（photoUrl, name, paragraphs, brandTag）

**预计时间**：10 分钟

---

## Phase 3：测试与验证

### Task 3.1：布局测试

**操作**：
- 验证移动端单列垂直布局
- 验证桌面端左右分栏布局
- 验证照片居中显示

**预计时间**：10 分钟

### Task 3.2：视觉测试

**操作**：
- 验证亮/暗模式颜色
- 验证照片圆形和边框
- 验证品牌标签样式

**预计时间**：10 分钟

---

## 任务依赖图

```
Phase 1 (AboutSection 组件)
├── Task 1.1 → Task 1.2 → Task 1.3 → Task 1.4 → Task 1.5

Phase 2 (集成)
└── Task 2.1

Phase 3 (测试)
├── Task 3.1
└── Task 3.2
```

---

## 实施顺序

1. **Phase 1** → 完成后等待确认
2. **Phase 2** → 完成后等待确认
3. **Phase 3** → 完成后整个变更结束