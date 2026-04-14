# Proposal: 添加 Hero Section

## 概述

为个人品牌站添加全屏 Hero Section，作为首页首屏展示区域，传达个人品牌核心信息。

## 需求描述

- **Hero 区域**：全屏高度（100vh），内容居中展示
- **展示内容**：姓名、职业、一句话简介
- **CTA 按钮**：跳转到项目区域
- **背景效果**：动态科技感粒子渐变
- **主题支持**：亮色/暗色模式自适应

## 技术方案建议

### 1. 组件结构

```
src/components/Hero/
├── HeroSection.tsx      # 主组件
├── ParticleBackground.tsx  # 粒子背景
└── index.ts             # 导出
```

### 2. 粒子背景实现

**推荐方案：使用 `tsParticles` 库**

| 方案 | 优点 | 缺点 |
|------|------|------|
| tsParticles | React 友好、配置灵活、包体积可控(~50KB) | 需添加依赖 |
| Canvas 手写 | 无依赖、完全可控 | 实现复杂、代码量大 |
| CSS 动画 | 无依赖、简单 | 效果有限、难定制 |

**tsParticles 配置策略**：
- 粒子数量：桌面端 80，移动端 40（通过 `detectRetina` 自适应）
- 粒子颜色：使用主题色变量，切换主题时自动更新
- 渐变连接线：低透明度，增添科技感

### 3. 渐变背景

```css
/* 亮色模式 */
bg-gradient-to-br from-primary/20 via-background to-accent/20

/* 暗色模式 */
bg-gradient-to-br from-primary-dark/20 via-background-dark to-accent-dark/20
```

### 4. 主题切换

- 使用 CSS 变量（`--primary`, `--background` 等）控制颜色
- 暗色模式通过 `dark:` Tailwind 前缀或 CSS 类切换
- 粒子颜色随主题变化：监听 `class` 属性或 `data-theme` 变化

### 5. CTA 按钮

- 使用锚点跳转 `<a href="#projects">`
- 需确保项目区域有 `id="projects"`
- 按钮样式：渐变背景 + hover 发光效果

## 边界情况与遗漏

| 场景 | 处理方案 |
|------|----------|
| 移动端（小屏幕） | 减小字体、减少粒子数量、垂直布局 |
| 减少动画偏好 | 检测 `prefers-reduced-motion`，禁用粒子动画 |
| 浏览器兼容性 | 使用 CSS @supports 检查 backdrop-filter |
| 首屏性能 | 粒子组件使用 `React.lazy` 延迟加载 |
| 无 JavaScript | 提供纯 CSS 降级背景色 |

## Out of Scope

- 项目区域的具体实现（仅添加跳转按钮）
- 其他页面（如 About、Contact）布局
- SEO 优化（meta tags 等）
- 多语言支持

## 影响评估

- **新增依赖**：`tsparticles` + `react-tsparticles`
- **样式变更**：Tailwind 配置需添加主题色变量
- **现有组件**：无破坏性变更
- **性能影响**：首屏 JS bundle 增加约 50KB（gzip）