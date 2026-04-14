# Design: 顶部导航栏视觉与交互规范

## 概述

本文档定义顶部导航栏的视觉设计规范和交互行为，使用 Given/When/Then 格式描述。

## 设计规格

### 布局

| 属性 | 值 |
|------|-----|
| 位置 | `fixed top-0 left-0 right-0` |
| 高度 | `h-16` (64px) |
| 内边距 | `px-6`（桌面端）, `px-4`（移动端）|
| z-index | `z-50` |

### 背景

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 背景色 | `bg-background/80` | `dark:bg-background-dark/80` |
| 模糊 | `backdrop-blur-md` | `backdrop-blur-md` |
| 边框底 | `border-b border-primary/10` | `border-b border-primary-dark/10` |

### 左侧（Logo/名字）

| 属性 | 值 |
|------|-----|
| 字号 | `text-xl font-bold` |
| 颜色 | `text-foreground` / `dark:text-foreground-dark` |
| hover | `hover:text-primary` |

### 右侧（导航链接）

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 默认色 | `text-foreground` | `text-foreground-dark` |
| hover 色 | `hover:text-primary` | `hover:text-primary-dark` |
| 字重 | `font-medium` | — |
| 间距 | `gap-8` (桌面), `gap-4` (移动) |

### 链接列表

| 标签 | 目标 |
|------|------|
| 首页 | `#hero` |
| 项目 | `#projects` |
| 联系我 | `#contact` |

---

## 交互行为

### 场景 1：页面加载

**Given** 用户访问网站
**When** 页面加载完成
**Then** 导航栏固定在顶部
**And** 显示 logo/名字和三个导航链接
**And** 背景为半透明 + 模糊效果

### 场景 2：点击导航链接

**Given** 用户在页面任意位置
**When** 用户点击"项目"链接
**Then** 页面平滑滚动到 `#projects` 区域
**And** 滚动过程中导航栏背景保持模糊效果

### 场景 3：页面滚动

**Given** 用户向下滚动页面
**When** 页面滚动超过 Hero 区域
**Then** 导航栏背景保持可见
**And** 毛玻璃效果持续保持

### 场景 4：主题切换

**Given** 用户切换网站主题
**When** 从亮色切换到暗色
**Then** 导航栏背景变为暗色半透明
**And** 导航文字颜色自动适配

### 场景 5：移动端适配

**Given** 用户使用移动设备（< 768px）
**When** 页面加载
**Then** 导航栏内边距减小
**And** 链接间距减小
**And** 文字大小适当缩小

---

## 组件 Props

```typescript
interface NavbarProps {
  name: string;                    // 左侧显示的名字或 logo 文字
  links?: NavLink[];              // 导航链接列表，默认值见下文
}

interface NavLink {
  label: string;                  // 显示文字
  href: string;                    // 跳转目标（如 #hero）
}
```

**默认链接：**
```typescript
const defaultLinks = [
  { label: '首页', href: '#hero' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
];
```

---

## 验收标准

1. ✅ 导航栏固定在页面顶部，滚动时保持可见
2. ✅ 左侧显示名字，点击可回到顶部
3. ✅ 右侧显示三个导航链接
4. ✅ 点击链接平滑滚动到对应 section
5. ✅ 背景半透明 + 模糊效果
6. ✅ 亮/暗模式颜色正确切换
7. ✅ 移动端布局适配正确
8. ✅ Hero 区域内容不被导航栏遮挡