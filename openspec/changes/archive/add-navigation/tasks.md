# Tasks: 顶部导航栏实施任务

## 概述

分阶段实施顶部导航栏，每个 Phase 完成后等待确认。

---

## Phase 1：创建导航栏组件

### Task 1.1：创建 Navbar 组件

**文件**：`src/components/Navigation/Navbar.tsx`

- 创建 React 函数组件
- 定义 Props 接口（name, links）
- 实现固定顶部布局（`fixed top-0 left-0 right-0 z-50`）
- 实现毛玻璃背景（`backdrop-blur-md bg-background/80`）
- 实现左右两侧布局（flex justify-between items-center）

**预计时间**：15 分钟

### Task 1.2：实现左侧 Logo/名字区域

**文件**：`src/components/Navigation/Navbar.tsx`

- 添加左侧名字显示
- 设置 hover 效果（`hover:text-primary`）
- 点击跳转到 `#hero`（回到顶部）

**预计时间**：10 分钟

### Task 1.3：实现右侧导航链接

**文件**：`src/components/Navigation/Navbar.tsx`

- 实现默认导航链接（首页、项目、联系我）
- 设置 hover 效果
- 链接指向对应 section id

**预计时间**：10 分钟

### Task 1.4：创建导出入口

**文件**：`src/components/Navigation/index.ts`

- 导出 Navbar 组件
- 导出 Props 类型和 NavLink 接口

**预计时间**：5 分钟

---

## Phase 2：更新 Hero Section

### Task 2.1：添加 Contact Section 占位

**文件**：`src/components/Hero/HeroSection.tsx`

- 在 HeroSection 底部添加 `<section id="contact">` 占位
- 预留"联系我"区域

**预计时间**：10 分钟

### Task 2.2：修复 Hero 内容被导航栏遮挡

**文件**：`src/components/Hero/HeroSection.tsx`

- 在 Hero 区域的顶部添加 `pt-16`（导航栏高度）
- 确保 Hero 内容不被固定导航栏遮挡

**预计时间**：5 分钟

---

## Phase 3：集成到 App

### Task 3.1：集成 Navbar 到 App

**文件**：`src/App.tsx`

- 引入 Navbar 组件
- 添加到 App 中（HeroSection 之前）

**预计时间**：10 分钟

### Task 3.2：配置暗色模式样式

**文件**：`src/index.css`

- 添加 `dark:bg-background-dark/80` 样式
- 添加导航栏暗色模式边框颜色

**预计时间**：10 分钟

---

## Phase 4：测试与验证

### Task 4.1：导航功能测试

**操作**：
- 点击各导航链接验证平滑滚动
- 验证滚动时导航栏保持可见

**预计时间**：10 分钟

### Task 4.2：视觉测试

**操作**：
- 验证毛玻璃背景效果
- 验证亮/暗模式切换
- 验证移动端布局

**预计时间**：10 分钟

---

## 任务依赖图

```
Phase 1 (导航栏组件)
├── Task 1.1 → Task 1.2 → Task 1.3 → Task 1.4

Phase 2 (更新 Hero)
├── Task 2.1 → Task 2.2

Phase 3 (集成)
├── Task 3.1 → Task 3.2

Phase 4 (测试)
├── Task 4.1
└── Task 4.2
```

---

## 实施顺序

1. **Phase 1** → 完成后等待确认
2. **Phase 2** → 完成后等待确认
3. **Phase 3** → 完成后等待确认
4. **Phase 4** → 完成后整个变更结束