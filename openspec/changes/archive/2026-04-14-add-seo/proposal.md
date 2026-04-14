# Proposal: SEO 基础优化和社交身份支持

## 概述

为个人品牌站添加基础 SEO 优化和社交媒体身份支持，提升搜索引擎可见性和社交分享体验。

## 需求描述

- **HTML Meta Tags**：设置 title、description、keywords
- **语义化 HTML**：审查并优化 HTML 结构
- **社交媒体支持**：Open Graph 和 Twitter Card meta tags
- **robots.txt**：允许 Google 爬虫索引

## 技术方案建议

### 1. HTML Meta Tags

**文件**：`index.html`

```html
<!-- Primary Meta Tags -->
<title>Your Name - Full-Stack Developer</title>
<meta name="title" content="Your Name - Full-Stack Developer">
<meta name="description" content="Building digital experiences with passion and precision">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="Your Name - Full-Stack Developer">
<meta property="og:description" content="Building digital experiences with passion and precision">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:title" content="Your Name - Full-Stack Developer">
<meta property="twitter:description" content="Building digital experiences with passion and precision">
```

### 2. 语义化 HTML 审查

审查现有组件，确保使用正确的语义化标签：

| 现有内容 | 建议标签 | 状态 |
|----------|----------|------|
| 导航栏 | `<header>`, `<nav>` | 需优化 |
| Hero Section | `<section>`, `<header>` | 已正确 |
| 项目展示区 | `<section>` | 已正确 |
| 项目卡片 | `<article>` | 已正确 |
| 关于我区域 | `<section>` | 需优化 |

### 3. robots.txt

**文件**：`public/robots.txt`

```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

## 语义化 HTML 优化建议

### Navbar

```tsx
// 当前
<nav className="fixed top-0 ...">

// 优化为
<header>
  <nav>
    {/* nav content */}
  </nav>
</header>
```

### About Section

```tsx
// 当前
<section id="about">

// 优化为
<section id="about" aria-labelledby="about-heading">
  <h2 id="about-heading">关于我</h2>
</section>
```

## 边界情况与遗漏

| 场景 | 处理方案 |
|------|----------|
| title 动态更新 | 后续可通过 React Helmet 管理 |
| 多语言 SEO | 后续扩展 |
| sitemap.xml | 后续添加 |
| canonical URL | 后续添加 |

## Out of Scope

- 联系表单（Contact Form）
- 多语言支持
- sitemap.xml 生成

## 影响评估

- **修改文件**：`index.html`
- **新增文件**：`public/robots.txt`
- **样式变更**：无
- **性能影响**：无