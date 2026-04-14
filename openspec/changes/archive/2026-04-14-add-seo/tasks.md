# Tasks: SEO 基础优化实施任务

## 概述

分阶段实施 SEO 基础优化。

---

## Phase 1：更新 index.html

### Task 1.1：添加基础 Meta Tags

**文件**：`index.html`

- 添加 `<title>`
- 添加 `<meta name="description">`
- 添加 `<meta name="keywords">`
- 添加 `<meta name="author">`
- 添加 `<meta name="viewport">`
- 添加 `<meta name="robots">`

**预计时间**：10 分钟

### Task 1.2：添加 Open Graph Tags

**文件**：`index.html`

- 添加 `og:type`
- 添加 `og:title`
- 添加 `og:description`
- 添加 `og:url`
- 添加 `og:site_name`
- 添加 `og:image`

**预计时间**：10 分钟

### Task 1.3：添加 Twitter Card Tags

**文件**：`index.html`

- 添加 `twitter:card`
- 添加 `twitter:title`
- 添加 `twitter:description`
- 添加 `twitter:image`

**预计时间**：10 分钟

---

## Phase 2：创建 robots.txt

### Task 2.1：创建 robots.txt

**文件**：`public/robots.txt`

- 创建 `User-agent: *`
- 添加 `Allow: /`
- 添加 Sitemap 链接

**预计时间**：5 分钟

---

## Phase 3：语义化 HTML 优化

### Task 3.1：优化 Navbar 语义化

**文件**：`src/components/Navigation/Navbar.tsx`

- 用 `<header>` 包裹 nav
- 添加 aria-labelledby
- 添加 "主导航" aria-label

**预计时间**：10 分钟

### Task 3.2：优化 AboutSection 语义化

**文件**：`src/components/About/AboutSection.tsx`

- 添加 id="about-heading"
- 添加 aria-labelledby="about-heading"

**预计时间**：10 分钟

### Task 3.3：添加 Footer 语义化

**文件**：`src/App.tsx`

- 在 main 外包裹 `<footer>`
- 添加版权信息和链接

**预计时间**：10 分钟

---

## Phase 4：测试与验证

### Task 4.1：Meta Tags 验证

**操作**：
- 检查 index.html 源码
- 验证所有 meta tags 存在

**预计时间**：10 分钟

### Task 4.2：语义化 HTML 验证

**操作**：
- 使用 HTML 验证工具检查
- 验证 aria 标签正确使用

**预计时间**：10 分钟

### Task 4.3：robots.txt 验证

**操作**：
- 访问 `/robots.txt` 确认可访问
- 验证内容正确

**预计时间**：5 分钟

---

## 任务依赖图

```
Phase 1 (index.html)
├── Task 1.1 → Task 1.2 → Task 1.3

Phase 2 (robots.txt)
└── Task 2.1

Phase 3 (语义化)
├── Task 3.1
├── Task 3.2
└── Task 3.3

Phase 4 (测试)
├── Task 4.1
├── Task 4.2
└── Task 4.3
```

---

## 实施顺序

1. **Phase 1** → 完成后等待确认
2. **Phase 2** → 完成后等待确认
3. **Phase 3** → 完成后等待确认
4. **Phase 4** → 完成后整个变更结束