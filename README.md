# 个人简历网站（Neo-brutalist Zine × 个人博客）

基于 **React 19 + TanStack Start + TypeScript + Tailwind CSS v4** 的个人简历与写作网站。视觉为「新粗野主义 × 杂志拼贴」风格，中英双语简历 + 中文 AI 观点文章，构建时静态预渲染并自动部署到 GitHub Pages。

- 中文简历：<https://zk0015.github.io/zkjianli/>
- 英文简历：<https://zk0015.github.io/zkjianli/en/>
- 文章归档：<https://zk0015.github.io/zkjianli/writing/>

## 页面结构

- **顶部导航**：概览 / 关于我 / 经历 / 项目 / 技能 / 联系，右上角中英文切换与「联系我」按钮
- **Hero 首屏**：`BUILD. SHIP. SHARE.` 大字报 + 戴黑框眼镜的原创角色插画 + 状态贴纸 + 数据亮点
- **概览三栏**：
  - `01 最新文章 / 精选项目`：有已发布文章时可在两者间切换，没有文章时只显示精选项目
  - `02 经历速览`
  - `03 关于我`（短简介 + 社交入口 + 「阅读文章」）
- **关于我**：短简介 + **AI 观点与思考**文章区（分类筛选、置顶文章、文章列表）+ 作者名片 + 快速了解我
  - 还没有已发布文章时显示「第一篇文章正在路上」空状态
- **文章**：`/writing/` 全部文章归档页、`/writing/<slug>/` 文章详情页（独立链接、SEO head、阅读进度条）
- **项目**：三张项目卡片 + 「查看详情」弹窗
- **联系**：荧光绿 CTA 面板 + 邮箱 / GitHub / 微信 / 所在地票券，邮箱与微信点击复制并弹出提示
- **打印**：浏览器打印时自动隐藏导航、文章区、弹窗、插画与装饰，展开全部简历板块

## 修改简历内容

主要编辑 `src/data/resume.ts`（除特别说明外文案同时包含 `zh` 和 `en`）：

| 导出项 | 作用 |
| --- | --- |
| `profile` | 姓名、职位、首屏标题、简介 `summary`、关于我短简介 `shortBio`、所在地、求职状态、数据亮点 |
| `channels` | 邮箱、GitHub、微信号 |
| `about` | 快速了解我（`facts`）；`paragraphs` 为旧版长介绍数据，当前新界面不再展示 |
| `experiences` | 工作经历（按时间倒序） |
| `education` | 教育背景 |
| `projects` | 项目卡片；`link` 为空时弹窗显示「项目链接暂未添加」，填写后显示打开链接按钮 |
| `skillGroups` | 技能分类与标签，第一组前 6 项同时显示在概览「常用工具」 |

其他说明：

- 首屏角色插画在 `public/hero-character.png`，直接替换该文件即可。
- 页面固定文案（导航、按钮、空状态、文章页文案等）在 `src/data/ui.ts`。
- 站点地址和子路径在 `siteConfig` 中；如果更换仓库名或改用自定义域名，请同时修改：
  - `src/data/resume.ts` 的 `siteConfig.basePath`、`siteConfig.siteUrl`
  - `vite.config.ts` 中的 `basePath`
  - `src/router.tsx` 中的 `basePath`

## 写文章

文章使用 **Markdown** 维护，放在 `src/content/writing/`。目录里已有一份 `_template.md` 模板（`draft: true`，不会发布）。

复制模板并新建 `src/content/writing/my-article.md`：

```md
---
title: "文章标题"
slug: "my-article"
date: "2026-12-20"
summary: "一句话摘要，会显示在卡片和页面 description 里。"
category: "ai"        # ai | frontend | craft
tags: ["AI", "工作流"]
cover: "lime"         # lime | orange | sky | lilac
featured: true        # 是否置顶
draft: false          # 改成 false 才会发布
---

正文使用标准 Markdown：`##` 小标题、> 引用、列表、代码块、链接、加粗等都会按站点样式渲染。
```

说明：

- `draft: true` 的文章不会出现在列表和构建产物中；改成 `false` 并提交推送后自动发布。
- 不需要手写阅读时间，会根据中文字符数 + 英文词数自动估算，也可以在 frontmatter 里加 `readingTime: 6` 覆盖。
- 文章只写中文；中英文简历里都会展示文章入口，英文模式下标注「中文」。
- 文章发布后：
  - 「关于我」自动从空状态变为文章列表（支持 `全部 / AI 观点 / 前端工程 / 创作实践` 筛选）
  - 概览 01 栏自动出现「最新文章 / 精选项目」切换
  - 构建时由 `vite.config.ts` 读取 `src/content/writing/` 自动把 `/writing/` 与每篇 `/writing/<slug>/` 加入预渲染列表
- 首篇文章发布前，线上只显示「第一篇文章正在路上」空状态，不会展示示例假文章。
- 当前未包含评论、RSS 与 sitemap，后续可以按需补充（评论可接 Giscus）。

## 过渡动画

动效全部使用纯 CSS，定义在 `src/styles.css`：

- 首屏入场：左侧文案逐项上浮、荧光笔高亮从左扫出、海报滑入回正、爆炸贴纸与姓名牌依次弹出
- 标签切换：面板淡入、导航当前项弹一下、标题高亮块旋转弹出、卡片错峰入场
- 概览 01 切换：新列重播卡片入场；筛选文章：只重绘文章区域并让列表错峰入场
- 悬停与按压：按钮 / 卡片上移 + 硬阴影变长，按下回弹；海报与贴纸轻摆
- 弹窗与提示：遮罩淡入、弹窗缩放进入、复制提示弹出、文章页顶部阅读进度条
- 手机菜单：整体展开 + 导航项依次滑入
- 所有入场动画只在 `prefers-reduced-motion: no-preference` 下生效；打印 / PDF 强制关闭全部动画

## 本地开发

```bash
npm install
npm run dev
```

本地开发地址：<http://localhost:3000/zkjianli/>（英文版 `/zkjianli/en/`，文章归档 `/zkjianli/writing/`）。

```bash
npm run build   # 构建并预渲染中英文页面、文章归档与每篇文章到 dist/client
npm run preview # 本地预览生产构建
npm run lint    # ESLint 检查
npm run format  # Prettier 格式化 + ESLint 自动修复
```

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`：推送到 `main` 分支后，GitHub Actions 会自动执行 `npm ci`、`npm run build`，并把 `dist/client` 发布到 GitHub Pages。

首次使用前请确认仓库的 **Settings → Pages → Build and deployment → Source** 已选择 **GitHub Actions**。

静态化要点：

1. `vite.config.ts` 开启了 `prerender`，构建时把 `/`、`/en`、`/writing` 以及 `src/content/writing/` 下所有 `draft` 不为 `true` 的文章路径预渲染为独立 HTML。
2. 文章页的 `head` 由 `src/lib/head.ts` 生成 title、description、canonical、`og:type=article`、发布时间与标签。
3. `public/404.html` 是不依赖脚本的独立静态 404 页面，访问未知路径时由 GitHub Pages 返回；站内客户端路由的 404 由 `src/components/not-found.tsx` 渲染。

## 导出 PDF

页面提供了「保存为 PDF」按钮（调用浏览器打印）。打印样式在 `src/styles.css` 的 `@media print` 中：隐藏导航、按钮、文章列表、弹窗、装饰与插画，展开全部简历板块，直接在打印对话框选择「另存为 PDF」。

## 目录结构

```text
src/
  assets/fonts/               Archivo Black / Permanent Marker / JetBrains Mono
  components/
    site-header.tsx           顶部导航 + 移动端菜单 + 语言切换入口
    hero.tsx                  首屏大字报 + 角色插画 + 贴纸 + 数据
    home-section.tsx          概览 01/02/03（含最新文章 / 精选项目切换）
    about-section.tsx         关于我：文章筛选、置顶文章、列表、空状态、作者名片与 facts
    experience-section.tsx    经历卡片 + 教育背景
    projects-section.tsx      项目卡片 + 项目封面
    project-dialog.tsx        项目详情弹窗
    skills-section.tsx        技能卡片
    contact-section.tsx       联系 CTA + 票券（邮箱 / 微信复制）
    email-toast.tsx           复制成功 / 失败提示（5.2s 倒计时）
    site-footer.tsx           页脚（简历页按钮 / 文章页链接两种模式）
    writing-layout.tsx        文章归档与详情页共用布局（页头 + 页脚）
    writing-archive-page.tsx  /writing 归档页
    writing-post-page.tsx     /writing/$slug 详情页 + 阅读进度条
    not-found.tsx             404
  content/writing/
    _template.md              文章 Markdown 模板（draft: true）
  data/
    resume.ts                 简历内容（中英双语）
    ui.ts                     页面固定文案（中英双语）
  lib/
    writing.ts                Markdown frontmatter 解析、阅读时长、排序与 HTML 渲染
    head.ts                   简历页 / 文章页的 head 元信息
    tabs.ts                   板块顺序与类型
    email.ts                  邮箱 / 微信复制与提示事件
    shapes.ts                 爆炸贴纸多边形
  routes/
    __root.tsx                全局 HTML 外壳、字体、样式
    index.tsx                 中文简历 /
    en.tsx                    英文简历 /en
    writing.index.tsx         文章归档 /writing/
    writing.$slug.tsx         文章详情 /writing/$slug
    routeTree.gen.ts          自动生成的路由树
  router.tsx                  路由实例与 basepath
  styles.css                  Tailwind 引入 + 全部主题令牌、组件、动效与打印样式
public/
  hero-character.png          首屏角色插画
  favicon.svg / 404.html / .nojekyll
.github/workflows/deploy.yml  GitHub Pages 自动部署
```
