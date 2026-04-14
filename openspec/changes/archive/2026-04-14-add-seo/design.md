# Design: SEO 基础优化视觉与交互规范

## 概述

本文档定义 SEO 基础优化的具体实施规范。

## HTML Meta Tags 规范

### 必须包含的 Meta Tags

| Tag | 属性 | 内容示例 |
|-----|------|----------|
| title | — | `Your Name - Full-Stack Developer` |
| description | name | `Building digital experiences with passion and precision` |
| keywords | name | `developer, full-stack, portfolio` |
| author | name | `Your Name` |
| viewport | name | `width=device-width, initial-scale=1.0` |
| robots | name | `index, follow` |

### Open Graph Tags

| Property | Content |
|----------|---------|
| og:type | `website` |
| og:title | `Your Name - Full-Stack Developer` |
| og:description | `Building digital experiences with passion and precision` |
| og:url | `https://yourdomain.com` |
| og:site_name | `Your Name Portfolio` |
| og:image | `https://yourdomain.com/og-image.png` |

### Twitter Card Tags

| Name | Content |
|------|---------|
| twitter:card | `summary_large_image` |
| twitter:title | `Your Name - Full-Stack Developer` |
| twitter:description | `Building digital experiences with passion and precision` |
| twitter:image | `https://yourdomain.com/og-image.png` |

---

## 语义化 HTML 审查清单

### 页面结构

| 区域 | 建议标签 | aria-labelledby |
|------|----------|-----------------|
| 导航栏 | `<header>` > `<nav>` | nav-heading |
| Hero | `<section>` | hero-heading |
| 项目 | `<section>` | projects-heading |
| 关于我 | `<section>` | about-heading |
| 底部 | `<footer>` | — |

### ARIA 标签

| 组件 | aria-label | aria-current |
|------|------------|--------------|
| Navbar nav | "主导航" | page |
| Navbar links | "导航链接" | — |
| 链接到当前页 | — | `page` |

---

## robots.txt 规范

**位置**：`public/robots.txt`

```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

---

## 验收标准

1. ✅ index.html 包含完整的 title 和 description
2. ✅ 包含 Open Graph meta tags
3. ✅ 包含 Twitter Card meta tags
4. ✅ robots.txt 存在于 public 目录
5. ✅ robots.txt 允许 Google 爬虫
6. ✅ 语义化 HTML 结构正确
7. ✅ 使用 aria-labelledby 关联标题和区域