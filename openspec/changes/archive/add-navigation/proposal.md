# Proposal: 添加顶部导航栏

## 概述

为个人品牌站添加固定顶部导航栏，提供页面内快速导航能力。

## 需求描述

- **固定定位**：导航栏固定在页面顶部，滚动时保持可见
- **左侧区域**：个人 logo 或名字
- **右侧导航**：首页、项目、联系我 三个链接
- **平滑滚动**：点击导航链接平滑切换到对应 section
- **背景模糊**：切换时添加毛玻璃效果

## 技术方案建议

### 1. 组件结构

```
src/components/Navigation/
├── Navbar.tsx           # 主导航栏组件
└── index.ts            # 导出
```

### 2. 定位方案

```tsx
// 固定顶部 + 背景模糊
<nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80">
```

- `fixed top-0 left-0 right-0`：固定顶部全宽
- `z-50`：确保在其他内容之上
- `backdrop-blur-md`：背景模糊效果
- `bg-background/80`：半透明背景色

### 3. 布局

```tsx
<div className="flex items-center justify-between px-6 h-16">
  {/* 左侧 Logo/名字 */}
  <div className="flex-shrink-0">{name}</div>

  {/* 右侧导航链接 */}
  <div className="flex items-center gap-8">
    {links.map(link => (
      <a href={link.href}>{link.label}</a>
    ))}
  </div>
</div>
```

### 4. 导航链接

| 标签 | href | 对应 section |
|------|------|--------------|
| 首页 | `#hero` | `<section id="hero">` |
| 项目 | `#projects` | `<section id="projects">` |
| 联系我 | `#contact` | `<section id="contact">` |

### 5. 平滑滚动

已通过 `index.css` 中的 `scroll-behavior: smooth` 实现，无需额外代码。

### 6. 暗色模式支持

- 使用 Tailwind `dark:` 前缀
- 背景色：`dark:bg-background-dark/80`
- 文字颜色：`dark:text-foreground-dark`

## 边界情况与遗漏

| 场景 | 处理方案 |
|------|----------|
| 移动端（小屏幕） | 使用响应式设计，较小屏幕时考虑折叠菜单 |
| Hero 区域被遮挡 | 导航栏高度 64px，Hero section 可添加顶部 padding |
| 当前页面高亮 | 可选：滚动时检测当前 section 高亮对应链接 |
| 减少动画偏好 | backdrop-blur 可能导致性能问题，可选禁用 |

## Out of Scope

- 搜索功能
- 多级下拉菜单
- 用户登录/注册

## 影响评估

- **新增文件**：`src/components/Navigation/`
- **样式变更**：HeroSection 需添加顶部 padding 避免被遮挡
- **现有组件**：NavBar 需集成到 App.tsx
- **性能影响**：极小（纯 CSS backdrop-filter）

## 依赖

本变更依赖 `add-hero-section` 已创建的 Hero Section：
- Hero section 的 `#hero` 和 `#projects` id 需保持不变
- 如果需要"联系我" section，Hero Section 需添加对应占位