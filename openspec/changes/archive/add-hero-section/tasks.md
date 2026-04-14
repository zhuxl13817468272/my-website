# Tasks: Hero Section 实施任务

## 概述

分阶段实施 Hero Section，每个 Phase 完成后等待确认。

---

## Phase 1：基础结构与样式

### Task 1.1：创建 HeroSection 组件

**文件**：`src/components/Hero/HeroSection.tsx`

- 创建基础 React 函数组件
- 定义 Props 接口
- 实现全屏高度布局（`min-h-screen flex items-center justify-center`）
- 实现渐变背景
- 使用 Tailwind CSS 样式

**预计时间**：15 分钟

### Task 1.2：实现文本展示

**文件**：`src/components/Hero/HeroSection.tsx`

- 添加姓名显示（`text-6xl font-bold`）
- 添加职业显示（`text-2xl font-medium text-primary`）
- 添加简介文字（`text-lg text-muted-foreground`）
- 确保响应式（移动端字体缩小）

**预计时间**：10 分钟

### Task 1.3：创建导出入口

**文件**：`src/components/Hero/index.ts`

- 导出 HeroSection 组件
- 导出 Props 类型

**预计时间**：5 分钟

---

## Phase 2：CTA 按钮与交互

### Task 2.1：实现 CTA 按钮

**文件**：`src/components/Hero/HeroSection.tsx`

- 添加 CTA 按钮（`px-8 py-3 rounded-full bg-primary`）
- 实现 hover 效果（`hover:scale-105` + 发光阴影）
- 按钮文字和跳转链接从 props 传入

**预计时间**：15 分钟

### Task 2.2：实现平滑滚动

**文件**：`src/components/Hero/HeroSection.tsx`

- 添加锚点跳转处理
- 实现平滑滚动（`scroll-behavior: smooth`）
- 添加 `#projects` 区域占位（如果不存在）

**预计时间**：10 分钟

---

## Phase 3：粒子背景

### Task 3.1：安装 tsParticles 依赖

**命令**：`pnpm add tsparticles tsparticles-react`

**预计时间**：5 分钟

### Task 3.2：创建 ParticleBackground 组件

**文件**：`src/components/Hero/ParticleBackground.tsx`

- 使用 tsparticles 实现粒子效果
- 配置粒子数量（桌面 80 / 移动 40）
- 配置粒子颜色（主题色）
- 配置连接线

**预计时间**：25 分钟

### Task 3.3：主题色自适应

**文件**：`src/components/Hero/ParticleBackground.tsx`

- 监听主题变化
- 动态更新粒子颜色
- 处理 `prefers-reduced-motion`

**预计时间**：15 分钟

### Task 3.4：懒加载优化

**文件**：`src/components/Hero/index.ts`

- 使用 `React.lazy` 延迟加载粒子组件
- 添加 loading 状态（静态渐变背景作为 fallback）

**预计时间**：10 分钟

---

## Phase 4：集成与测试

### Task 4.1：集成到 App

**文件**：`src/App.tsx`

- 引入 HeroSection 组件
- 替换现有内容

**预计时间**：10 分钟

### Task 4.2：验证亮/暗模式

**操作**：

- 测试亮色模式显示
- 测试暗色模式显示
- 测试系统级暗色模式检测

**预计时间**：10 分钟

### Task 4.3：响应式测试

**操作**：

- 测试桌面端（> 768px）
- 测试移动端（< 768px）
- 验证字体大小、内边距、粒子数量

**预计时间**：10 分钟

---

## 任务依赖图

```
Phase 1 (基础)
├── Task 1.1 → Task 1.2 → Task 1.3

Phase 2 (CTA)
├── Task 2.1 → Task 2.2

Phase 3 (粒子背景)
├── Task 3.1 → Task 3.2 → Task 3.3 → Task 3.4

Phase 4 (集成)
├── Task 4.1 → Task 4.2
            └── Task 4.3
```

---

## 实施顺序

1. **Phase 1** → 完成后等待确认
2. **Phase 2** → 完成后等待确认
3. **Phase 3** → 完成后等待确认
4. **Phase 4** → 完成后整个变更结束