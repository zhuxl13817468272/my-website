# Design: "关于我"区域视觉与交互规范

## 概述

本文档定义"关于我"区域的视觉设计规范和交互行为，使用 Given/When/Then 格式描述。

## 设计规格

### 布局

| 属性 | 移动端 | 桌面端 |
|------|--------|--------|
| 布局方式 | 单列垂直 | 左右分栏 |
| 网格列数 | `grid-cols-1` | `lg:grid-cols-2` |
| 内边距 | `px-4 py-16` | `px-6 py-24` |
| 间距 | `gap-8` | `gap-12` |
| 最大宽度 | `max-w-4xl mx-auto` | `max-w-6xl mx-auto` |

### 照片

| 属性 | 值 |
|------|-----|
| 尺寸 | `w-48 h-48`（移动）<br>`w-64 h-64`（桌面）|
| 形状 | `rounded-full` 圆形 |
| 边框 | `border-4 border-primary/20` |
| 填充 | `object-cover` |
| 懒加载 | `loading="lazy"` |

### 姓名标题

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 字号 | `text-3xl` | — |
| 字重 | `font-bold` | — |
| 颜色 | `text-foreground` | `dark:text-foreground-dark` |
| 下边距 | `mb-4` | — |

### 简介段落

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 字号 | `text-base` | — |
| 颜色 | `text-muted-foreground` | `dark:text-muted-foreground-dark` |
| 行高 | `leading-relaxed` | — |
| 段落间距 | `mb-4` | — |

### 品牌标签

| 属性 | 亮色模式 | 暗色模式 |
|------|----------|----------|
| 形状 | `rounded-full` | — |
| 背景 | `bg-primary/10` | `dark:bg-primary-dark/20` |
| 文字颜色 | `text-primary` | `dark:text-primary-dark` |
| 内边距 | `px-4 py-2` | — |
| 字号 | `text-sm` | — |
| 字重 | `font-medium` | — |

---

## 交互行为

### 场景 1：页面加载

**Given** 用户访问网站
**When** 页面滚动到"关于我"区域
**Then** 显示个人照片和简介内容
**And** 品牌标签"赋才空间"显示在底部

### 场景 2：照片加载

**Given** 照片正在加载
**When** 图片未加载完成
**Then** 显示占位背景 `bg-muted`

### 场景 3：照片加载失败

**Given** 照片加载失败
**When** 图片请求返回错误
**Then** 显示占位图标或姓名首字母

### 场景 4：移动端查看

**Given** 用户使用移动设备
**When** 页面显示"关于我"区域
**Then** 照片显示在上方
**And** 文字内容显示在下方
**And** 布局为单列垂直

---

## 组件 Props

```typescript
interface AboutSectionProps {
  photoUrl?: string;       // 照片 URL，默认使用占位图
  name: string;           // 姓名
  paragraphs: string[];    // 简介段落（最多 3 段）
  brandTag?: string;      // 品牌标签，默认"赋才空间"
}
```

---

## 验收标准

1. ✅ 区域显示在项目展示区下方
2. ✅ 左右分栏布局（桌面端）
3. ✅ 移动端单列垂直布局
4. ✅ 照片为圆形，带边框
5. ✅ 简介显示 3 段文字
6. ✅ 品牌标签"赋才空间"显示在底部
7. ✅ 亮/暗模式颜色正确
8. ✅ 照片使用懒加载