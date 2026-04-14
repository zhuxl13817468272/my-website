# Proposal: 添加"关于我"区域

## 概述

为个人品牌站添加"关于我"展示区域，以左右布局呈现个人形象和简介内容。

## 需求描述

- **布局**：左右分栏（左侧照片，右侧文字）
- **左侧内容**：个人照片
- **右侧内容**：个人简介（3 段文字）
- **下方内容**：品牌标签"赋才空间"
- **位置**：项目展示区下方

## 技术方案建议

### 1. 组件结构

```
src/components/About/
├── AboutSection.tsx   # 关于我主组件
└── index.ts          # 导出
```

### 2. 布局方案

```tsx
// 左右分栏布局
<section id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
  {/* 左侧：照片 */}
  <div className="flex justify-center lg:justify-end">
    <img src={photo} alt={name} />
  </div>

  {/* 右侧：简介 */}
  <div>
    <h2>关于我</h2>
    <p>段落1</p>
    <p>段落2</p>
    <p>段落3</p>
    <div className="brand-tag">赋才空间</div>
  </div>
</section>
```

### 3. 响应式策略

| 屏幕尺寸 | 布局 |
|----------|------|
| 移动端 (< lg) | 单列，照片在上，文字在下 |
| 桌面端 (≥ lg) | 左右分栏，照片在左，文字在右 |

### 4. 照片方案

```tsx
// 照片样式
<img
  src={photoUrl}
  alt={name}
  className="w-64 h-64 rounded-full object-cover"
/>
```

- 尺寸：`w-64 h-64` (256x256)
- 形状：`rounded-full` 圆形
- 填充：`object-cover`
- 懒加载：`loading="lazy"`

### 5. 品牌标签

```tsx
<div className="brand-tag">
  <span>赋才空间</span>
</div>
```

- 样式：胶囊形状 `rounded-full`
- 背景：`bg-primary/10`
- 文字：`text-primary`

## 组件 Props

```typescript
interface AboutSectionProps {
  photoUrl: string;      // 照片 URL
  name: string;          // 姓名
  paragraphs: string[];   // 3 段简介文字
  brandTag?: string;      // 品牌标签，默认"赋才空间"
}
```

## 边界情况与遗漏

| 场景 | 处理方案 |
|------|----------|
| 照片加载失败 | 显示占位图标或首字母 |
| 段落数量不足 | 至少显示 1 段，不足的用空字符串补齐 |
| 长文本 | 文字区域可滚动或截断 |
| 移动端适配 | 使用 flex-col 改为垂直布局 |

## Out of Scope

- 联系表单（Contact Form）

## 影响评估

- **新增文件**：`src/components/About/`
- **样式变更**：CSS Grid/Flex 布局
- **现有组件**：需在 App.tsx 中集成
- **性能影响**：图片懒加载，无性能问题

## 依赖

- 项目展示区 `#projects` 已存在
- 品牌标签"赋才空间"为硬编码