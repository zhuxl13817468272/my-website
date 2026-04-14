# Design: 项目展示区视觉与交互规范

## 概述

本文档定义项目展示区的视觉设计规范和交互行为，使用 Given/When/Then 格式描述。

## 设计规格

### 布局

| 属性 | 值 |
|------|-----|
| 位置 | Hero Section 下方 |
| 内边距 | `px-4 py-16`（移动端）, `px-6 py-24`（桌面端）|
| 网格列数 | `grid-cols-1`（移动）<br>`sm:grid-cols-2`（平板）<br>`lg:grid-cols-3`（桌面）|
| 卡片间距 | `gap-6` |
| 最大宽度 | `max-w-6xl mx-auto` |

### 卡片

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-xl` |
| 边框 | `border border-transparent` |
| 背景 | `bg-background dark:bg-background-dark` |
| 阴影 | `shadow-md` |
| 溢出 | `overflow-hidden` |

### 项目截图

| 属性 | 值 |
|------|-----|
| 尺寸 | `aspect-video` (16:9) |
| 填充 | `object-cover` |
| 懒加载 | `loading="lazy"` |

### 项目名称

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 字号 | `text-xl` | — |
| 字重 | `font-bold` | — |
| 颜色 | `text-foreground` | `dark:text-foreground-dark` |

### 项目简介

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 字号 | `text-base` | — |
| 颜色 | `text-muted-foreground` | `dark:text-muted-foreground-dark` |
| 行数限制 | `line-clamp-3` | — |

### GitHub 链接

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 样式 | 图标 + 文字 | — |
| 颜色 | `text-primary hover:text-primary/80` | `dark:text-primary-dark` |
| 图标 | GitHub SVG 图标 | — |

---

## Hover 微特效

| 特效 | 选择器 | 实现 |
|------|--------|------|
| 卡片上浮 | `.group:hover` | `translate-y-[-4px]` |
| 阴影加深 | `.group:hover` | `shadow-xl` |
| 图片放大 | `.group:hover img` | `scale-105` |
| 边框发光 | `.group:hover` | `border-primary/50` |
| 过渡时长 | — | `transition-all duration-300` |

### Hover 后的卡片样式

```css
.group:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
  border-color: rgba(59, 130, 246, 0.5);
}
```

---

## 交互行为

### 场景 1：页面加载

**Given** 用户访问网站
**When** 页面加载完成
**Then** 项目展示区显示在 Hero 下方
**And** 卡片以网格形式排列
**And** 显示至少 4 个项目卡片

### 场景 2：鼠标悬浮

**Given** 用户将鼠标移到项目卡片上
**When** 鼠标进入卡片区域
**Then** 卡片上浮 4px
**And** 阴影加深
**And** 图片轻微放大
**And** 边框显示主题色发光

### 场景 3：点击 GitHub 链接

**Given** 用户点击卡片上的 GitHub 图标
**When** 点击事件触发
**Then** 在新窗口打开 GitHub 仓库页面

### 场景 4：触屏设备

**Given** 用户使用触屏设备
**When** 用户点击或触摸卡片
**Then** 显示 `:focus` 状态（等同于 hover 效果）

### 场景 5：图片加载中

**Given** 项目截图正在加载
**When** 图片未加载完成
**Then** 显示占位背景色 `bg-muted`

### 场景 6：图片加载失败

**Given** 项目截图加载失败
**When** 图片请求返回错误
**Then** 显示占位图标 `bg-muted` + 图标

---

## 组件 Props

### ProjectCardProps

```typescript
interface ProjectCardProps {
  project: Project;
}
```

### ProjectSectionProps

```typescript
interface ProjectSectionProps {
  projects: Project[];
  title?: string;
}
```

### Project 接口

```typescript
interface Project {
  id: string;
  name: string;
  screenshot: string;
  description: string;
  githubUrl: string;
}
```

---

## 验收标准

1. ✅ 项目展示区在 Hero Section 下方
2. ✅ 卡片网格布局：移动端 1 列，平板 2 列，桌面 3 列
3. ✅ 每个卡片包含：截图、名称、简介、GitHub 链接
4. ✅ 最少显示 4 个项目
5. ✅ 悬浮时有微特效（上浮、阴影、图片放大、边框发光）
6. ✅ 图片使用懒加载
7. ✅ 亮/暗模式颜色正确
8. ✅ GitHub 链接在新窗口打开