# Design: Hero Section 视觉与交互规范

## 概述

本文档定义 Hero Section 的视觉设计规范和交互行为，使用 Given/When/Then 格式描述。

## 设计规格

### 布局

| 属性 | 值 |
|------|-----|
| 高度 | `100vh` 全屏 |
| 内边距 | `px-6 py-24`（桌面端）, `px-4 py-16`（移动端）|
| 内容对齐 | Flexbox 居中 (`justify-center items-center`) |

### 字体

| 元素 | 桌面端 | 移动端 | 字重 |
|------|--------|--------|------|
| 姓名 | `text-6xl` (3.75rem) | `text-4xl` (2.5rem) | `font-bold` |
| 职业 | `text-2xl` (1.5rem) | `text-xl` (1.25rem) | `font-medium` |
| 简介 | `text-lg` (1.125rem) | `text-base` (1rem) | `font-normal` |

### 颜色（亮色模式）

| 元素 | 颜色 |
|------|------|
| 姓名 | `text-foreground` |
| 职业 | `text-primary` |
| 简介 | `text-muted-foreground` |
| 背景渐变起点 | `from-primary/20` |
| 背景渐变终点 | `to-accent/20` |

### 颜色（暗色模式）

| 元素 | 颜色 |
|------|------|
| 姓名 | `text-foreground` |
| 职业 | `text-primary` |
| 简介 | `text-muted-foreground` |
| 背景渐变起点 | `dark:from-primary/30` |
| 背景渐变终点 | `dark:to-accent/30` |

### CTA 按钮

| 属性 | 默认态 | Hover 态 |
|------|--------|----------|
| 背景 | `bg-primary` | `bg-primary/90` + `shadow-lg shadow-primary/50` |
| 文字 | `text-primary-foreground` | `text-primary-foreground` |
| 圆角 | `rounded-full` | `rounded-full` |
| 内边距 | `px-8 py-3` | — |
| 动画 | — | `scale-105` 过渡 200ms |

### 粒子背景

| 属性 | 桌面端 | 移动端 |
|------|--------|--------|
| 粒子数量 | 80 | 40 |
| 粒子大小 | 2-4px 随机 | 2-3px 随机 |
| 粒子颜色 | `primary` + `accent` 混合 | 同左 |
| 连接线长度 | 120px | 80px |
| 连接线透明度 | 0.3 | 0.2 |

---

## 交互行为

### 场景 1：页面加载

**Given** 用户访问网站首页
**When** 页面加载完成
**Then** Hero Section 完整显示，包括姓名、职业、简介、CTA 按钮
**And** 粒子背景持续动画

### 场景 2：主题切换（手动）

**Given** 用户点击主题切换按钮
**When** 主题从亮色切换到暗色
**Then** 背景渐变色变为暗色系
**And** 粒子颜色自动更新为暗色主题色
**And** 文字颜色保持可读性

### 场景 3：主题切换（自动）

**Given** 用户操作系统级暗色模式
**When** 用户首次访问网站
**Then** 网站自动检测并应用暗色主题

### 场景 4：CTA 点击

**Given** 用户在 Hero Section 看到 CTA 按钮
**When** 用户点击按钮
**Then** 页面平滑滚动到 `#projects` 区域

### 场景 5：减少动画偏好

**Given** 用户浏览器开启 `prefers-reduced-motion`
**When** 页面加载
**Then** 粒子动画禁用
**And** 背景显示静态渐变

### 场景 6：移动端适配

**Given** 用户使用移动设备访问
**When** 屏幕宽度 < 768px
**Then** 字体缩小
**And** 粒子数量减少至 40
**And** 内边距减小

---

## 组件 Props

```typescript
interface HeroSectionProps {
  name: string;           // 显示的姓名
  title: string;          // 职业标题
  tagline: string;        // 一句话简介
  ctaText: string;       // CTA 按钮文字
  ctaHref: string;       // CTA 跳转链接（默认 #projects）
}
```

---

## 验收标准

1. ✅ 全屏高度 Hero 区域正确显示
2. ✅ 姓名、职业、简介居中展示
3. ✅ CTA 按钮可点击并跳转
4. ✅ 粒子背景动画流畅
5. ✅ 亮/暗模式颜色正确切换
6. ✅ 移动端布局适配正确
7. ✅ 减少动画偏好时无动画
8. ✅ 首屏加载 < 2 秒（粒子懒加载）