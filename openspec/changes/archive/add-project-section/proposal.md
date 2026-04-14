# Proposal: 添加项目展示区

## 概述

为个人品牌站添加项目展示区域，以卡片形式呈现个人项目作品。

## 需求描述

- **位置**：Hero Section 下方
- **布局**：卡片式网格布局
- **卡片内容**：项目截图、项目名称、项目简介、GitHub 链接
- **项目数量**：最少 4 个
- **交互效果**：鼠标悬浮时有微特效
- **CTA 更新**：Hero Section 的 CTA 按钮跳转锚点更新为 `#projects`

## 技术方案建议

### 1. 组件结构

```
src/components/Projects/
├── ProjectCard.tsx      # 单个项目卡片
├── ProjectSection.tsx   # 项目展示区主组件
└── index.ts            # 导出
```

### 2. 网格布局

```tsx
// 响应式网格：移动端1列，平板2列，桌面3列
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
```

### 3. 卡片结构

```tsx
<article className="group relative overflow-hidden rounded-xl">
  {/* 项目截图 */}
  <img src={screenshot} alt={name} className="w-full aspect-video object-cover" loading="lazy" />

  {/* 项目信息 */}
  <div className="p-4">
    <h3>{name}</h3>
    <p>{description}</p>
    <a href={githubUrl} target="_blank" rel="noopener">GitHub</a>
  </div>

  {/* Hover 微特效 */}
  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
</article>
```

### 4. Hover 微特效方案

| 特效类型 | 实现方式 |
|----------|----------|
| 卡片上浮 | `group-hover:-translate-y-1` |
| 阴影加深 | `group-hover:shadow-xl` |
| 图片放大 | `group-hover:scale-105` |
| 边框发光 | `group-hover:border-primary/50` |

### 5. CTA 锚点更新

**文件**：`src/components/Hero/HeroSection.tsx`

```tsx
// 变更前
ctaHref="#projects"  // 指向旧的占位区域

// 变更后
ctaHref="#projects"  // 指向新的 ProjectSection（id 不变）
```

由于 `#projects` id 已在 HeroSection 中存在，新建的 ProjectSection 复用此 id 即可。

## 项目数据

```typescript
interface Project {
  id: string;
  name: string;
  screenshot: string;
  description: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: '1',
    name: '项目名称 1',
    screenshot: '/images/project1.jpg',
    description: '项目简介 1',
    githubUrl: 'https://github.com/username/project1',
  },
  // ... 至少 4 个项目
];
```

## 边界情况与遗漏

| 场景 | 处理方案 |
|------|----------|
| 图片加载失败 | 使用占位图或纯色背景 |
| GitHub 链接为空 | 隐藏链接按钮 |
| 长文本描述 | 限制行数 `line-clamp-3` |
| 移动端触摸 | hover 效果在触摸设备上通过 `:focus` 触发 |
| 无项目数据 | 显示空状态 "暂无项目" |

## Out of Scope

- 项目详情页（点击卡片不跳转详情）
- 项目搜索功能

## 影响评估

- **新增文件**：`src/components/Projects/`
- **样式变更**：CSS Grid 布局、Tailwind 动画类
- **现有组件**：HeroSection CTA 锚点无需修改（已指向 #projects）
- **性能影响**：图片懒加载，无性能问题

## 依赖

- Hero Section 的 `#projects` 锚点已存在
- 无其他组件依赖