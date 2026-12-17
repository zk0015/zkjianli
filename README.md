# 个人简历网站

基于 **React + TanStack Start + TypeScript + Tailwind CSS** 的个人简历网站，温暖专业风格，中英双语，静态预渲染后自动部署到 GitHub Pages。

- 中文版：<https://zk0015.github.io/zkjianli/>
- 英文版：<https://zk0015.github.io/zkjianli/en/>

> 当前 `src/data/resume.ts` 中的姓名、经历、项目、技能、联系方式均为**示例数据**，请替换为你自己的真实信息后再对外分享。

## 修改简历内容

只需要编辑 `src/data/resume.ts`（所有文案同时包含 `zh` 和 `en` 两种语言），页面组件不用动：

| 导出项        | 作用                                                         |
| ------------- | ------------------------------------------------------------ |
| `profile`     | 姓名、职位、首屏标题、简介、所在地、求职状态、头像、数据亮点 |
| `channels`    | 邮箱、GitHub、微信号                                         |
| `about`       | 关于我段落与快速信息卡                                       |
| `experiences` | 工作经历（按时间倒序）                                       |
| `education`   | 教育背景                                                     |
| `projects`    | 项目 / 作品卡片，填写 `link` 后自动显示跳转链接              |
| `skillGroups` | 技能分类与标签                                               |

其他说明：

- 头像：把图片放进 `public/` 目录（例如 `public/avatar.jpg`），再把 `profile.avatar` 改成 `'avatar.jpg'`；留空则显示姓名首字母。
- 导航、按钮、区块标题等页面固定文案在 `src/data/ui.ts`。
- 站点地址和子路径在 `siteConfig` 中；如果更换仓库名或改用自定义域名，请同时修改：
  - `src/data/resume.ts` 的 `siteConfig.basePath`、`siteConfig.siteUrl`
  - `vite.config.ts` 中的 `basePath`
  - `src/router.tsx` 中的 `basePath`

## 标签式导航

- 首屏下方是一排「关于我 / 经历 / 项目 / 技能 / 联系」标签，点击或使用方向键、Home / End 切换板块，同一时间只显示一个面板；顶部导航和首屏「联系我」按钮也会切换对应标签。
- 当前标签会写入地址栏（如 `#projects`），刷新或分享链接时会直接打开对应板块；切换中英文时会保留当前标签。
- 无 JavaScript 或打印 / 导出 PDF 时会自动隐藏标签栏并展开全部板块，保证内容完整可读。
- 标签页逻辑位于 `src/components/resume-tabs.tsx`，标签顺序和类型在 `src/lib/tabs.ts`。

## 过渡动画

所有动效均使用纯 CSS 与少量原生 JS 实现，没有引入动画库，定义集中在 `src/styles.css`：

- 标签页切换：高亮滑块平滑滑动（`src/components/resume-tabs.tsx` 里测量位置）、新面板淡入上移、吸顶后阴影与描边加深。
- 首屏依次入场：左侧问候、姓名、职位、标题、简介、按钮、数据逐项错开出现，右侧名片稍后跟上；徽标浮动与状态圆点呼吸延后衔接。
- 微反馈：按钮按下轻微缩放、箭头与图标悬停位移、移动端折叠菜单展开/收起过渡。
- 氛围细节：首屏与联系区的柔光背景缓慢漂移、邮箱复制提示底部 5.2 秒倒计时细线。
- 无障碍与打印：除颜色类过渡外，所有动效都只在 `prefers-reduced-motion: no-preference` 下生效；打印或导出 PDF 时自动关闭并展开全部内容。

## 本地开发

```bash
npm install
npm run dev
```

本地开发地址：<http://localhost:3000/zkjianli/>（英文版为 `/zkjianli/en`）。

```bash
npm run build   # 构建并在 dist/client 生成中英文静态页面
npm run preview # 本地预览生产构建
npm run lint    # ESLint 检查
npm run format  # Prettier 格式化 + ESLint 自动修复
```

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`：推送到 `main` 分支后，GitHub Actions 会自动执行 `npm ci`、`npm run build`，并把 `dist/client` 发布到 GitHub Pages。

首次使用前请确认仓库的 **Settings → Pages → Build and deployment → Source** 已选择 **GitHub Actions**。

部署流程中的两个静态化要点：

1. `vite.config.ts` 开启了 `prerender`，构建时把 `/`（中文）与 `/en`（英文）预渲染成 `dist/client/index.html` 和 `dist/client/en/index.html`。
2. `public/404.html` 是不依赖脚本的独立静态 404 页面，访问未知路径时由 GitHub Pages 直接返回，包含中英文提示和返回首页的链接。站内客户端路由的 404 由 `src/components/not-found.tsx` 渲染。

## 导出 PDF

页面提供了「保存为 PDF」按钮（调用浏览器打印）。打印样式在 `src/styles.css` 的 `@media print` 中：隐藏导航、按钮与装饰，展开折叠内容，使用浅色排版，直接在打印对话框选择「另存为 PDF」即可。

## 目录结构

```text
src/
  components/        页面组件（导航、Hero、标签页容器、关于、经历、项目、技能、联系、邮箱提示、页脚、404）
  data/
    resume.ts        简历内容（中英双语）——主要修改这里
    ui.ts            页面固定文案（中英双语）
  lib/
    head.ts          各语言页面的 title、description、canonical、hreflang
    tabs.ts          标签页的顺序与类型
    email.ts         邮件入口的复制邮箱逻辑
  routes/
    __root.tsx       全局 HTML 外壳、字体、样式
    index.tsx        中文首页 /
    en.tsx           英文页 /en
  router.tsx         路由实例与 basepath
  styles.css         Tailwind 主题（颜色、字体）、组件样式、动效与打印样式
public/              favicon.svg、404.html、.nojekyll 等静态文件
.github/workflows/   GitHub Pages 自动部署工作流
```
