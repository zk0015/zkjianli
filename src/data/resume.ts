/**
 * 简历内容数据（当前为示例数据）
 * 请把下面的示例信息替换为你自己的真实内容；每条文案都同时包含 zh（中文）和 en（英文）。
 * 页面组件只负责展示，修改简历内容只需要改这个文件。
 */

export type Locale = 'zh' | 'en'
export type LocalizedText = Record<Locale, string>

/** 中英文写法相同的词条（如技术名词）直接写字符串即可，这里统一转换为双语对象 */
function localized(...items: Array<string | LocalizedText>): LocalizedText[] {
  return items.map((item) =>
    typeof item === 'string' ? { zh: item, en: item } : item,
  )
}

export const siteConfig = {
  /** GitHub Pages 项目站点子路径，与 vite.config.ts、src/router.tsx 保持一致 */
  basePath: '/zkjianli/',
  /** 站点根地址，用于 canonical、hreflang 等绝对链接 */
  siteUrl: 'https://zk0015.github.io/zkjianli',
}

export const profile = {
  name: { zh: '张可', en: 'Zhang Ke' },
  initials: 'ZK',
  role: { zh: '高级前端工程师', en: 'Senior Frontend Engineer' },
  greeting: { zh: '你好，我是', en: "Hello, I'm" },
  headline: {
    zh: '把复杂的想法，做成清晰、好用的产品。',
    en: 'Turning complex ideas into clear, useful products.',
  },
  summary: {
    zh: '6 年前端开发经验，专注于 React 生态与企业级中后台产品。擅长从零搭建组件体系、优化页面性能，并与设计、产品紧密协作，让每个细节都服务于真实的使用场景。',
    en: 'Frontend engineer with 6 years of experience building React products and enterprise dashboards. I enjoy crafting component systems from scratch, tuning web performance, and working closely with designers and PMs so every detail serves a real use case.',
  },
  location: { zh: '中国 · 杭州', en: 'Hangzhou, China' },
  availability: { zh: '开放新的工作机会', en: 'Open to new opportunities' },
  /** 可选头像：把图片放进 public 目录（例如 public/avatar.jpg），这里填 'avatar.jpg'；留空时显示姓名首字母 */
  avatar: '',
  stats: [
    { value: '6+', label: { zh: '年前端经验', en: 'Years of experience' } },
    { value: '20+', label: { zh: '交付项目', en: 'Projects delivered' } },
    { value: '3', label: { zh: '个行业领域', en: 'Industries served' } },
  ],
}

export const channels = {
  email: 'hello@example.com',
  github: 'https://github.com/zk0015',
  githubLabel: 'zk0015',
  wechat: 'your-wechat-id',
}

export const about = {
  paragraphs: [
    {
      zh: '我是一名有 6 年经验的前端工程师，目前专注于 React 技术栈下的企业级产品研发。过去几年里，我参与并主导过数据看板、客户服务工作台、内容管理平台等多个从 0 到 1 的项目。',
      en: "I'm a frontend engineer with six years of experience, currently focused on building enterprise products with React. Over the years I've helped ship data dashboards, customer-support workspaces, and content platforms from scratch.",
    },
    {
      zh: '比起单纯地完成需求，我更在意一件事：用户是否真的用得顺手。因此我习惯在动手前先理解业务目标，在实现时兼顾可维护性与体验细节，也乐于把经验沉淀成组件、规范和文档，帮助团队一起成长。',
      en: 'More than checking off tickets, I care whether people can actually use what we build with ease. I like to understand the business goal first, balance maintainability with craft in the implementation, and turn what I learn into components, guidelines, and docs that help the whole team move faster.',
    },
  ],
  facts: [
    {
      label: { zh: '所在地', en: 'Location' },
      value: { zh: '中国 · 杭州', en: 'Hangzhou, China' },
    },
    {
      label: { zh: '工作年限', en: 'Experience' },
      value: { zh: '6 年', en: '6 years' },
    },
    {
      label: { zh: '语言', en: 'Languages' },
      value: {
        zh: '中文（母语）、英语（工作沟通）',
        en: 'Chinese (native), English (professional)',
      },
    },
    {
      label: { zh: '当前状态', en: 'Status' },
      value: { zh: '开放新的工作机会', en: 'Open to new opportunities' },
    },
  ],
}

export interface ExperienceItem {
  company: LocalizedText
  role: LocalizedText
  period: LocalizedText
  location: LocalizedText
  summary: LocalizedText
  highlights: LocalizedText[]
  tags: LocalizedText[]
}

export const experiences: ExperienceItem[] = [
  {
    company: { zh: '星野科技（示例）', en: 'Xingye Tech (Sample)' },
    role: { zh: '高级前端工程师', en: 'Senior Frontend Engineer' },
    period: { zh: '2023.03 — 至今', en: 'Mar 2023 — Present' },
    location: { zh: '杭州', en: 'Hangzhou' },
    summary: {
      zh: '负责企业级数据产品的前端架构与交付，带领 4 人小组推进组件库与性能治理。',
      en: 'Lead frontend architecture and delivery for enterprise data products, guiding a team of four on the design system and performance program.',
    },
    highlights: [
      {
        zh: '从零搭建基于 React + TypeScript 的组件库，覆盖 40+ 业务组件，新页面开发效率提升约 40%。',
        en: 'Built a React + TypeScript component library from scratch with 40+ components, speeding up new page delivery by roughly 40%.',
      },
      {
        zh: '主导核心看板性能优化，首屏加载时间从 3.8s 降至 1.4s，LCP 达到 1.8s。',
        en: 'Led performance work on the core dashboard, cutting initial load from 3.8s to 1.4s and bringing LCP down to 1.8s.',
      },
      {
        zh: '建立前端规范、代码评审与自动化发布流程，线上缺陷率下降 35%。',
        en: 'Established frontend standards, code reviews, and automated releases, reducing production defects by 35%.',
      },
    ],
    tags: localized('React', 'TypeScript', 'Monorepo', {
      zh: '性能优化',
      en: 'Performance',
    }),
  },
  {
    company: { zh: '云杉互动（示例）', en: 'Yunshan Interactive (Sample)' },
    role: { zh: '前端工程师', en: 'Frontend Engineer' },
    period: { zh: '2020.07 — 2023.02', en: 'Jul 2020 — Feb 2023' },
    location: { zh: '杭州', en: 'Hangzhou' },
    summary: {
      zh: '负责客户服务工作台与内容管理平台的前端开发，深度参与需求评审、技术方案设计与上线保障。',
      en: 'Built the customer-support workspace and content management platform, taking part in requirement reviews, technical design, and release readiness.',
    },
    highlights: [
      {
        zh: '重构工单处理流程的交互与状态管理，单次处理平均耗时减少 25%。',
        en: 'Reworked the interaction and state management of the ticket workflow, cutting average handling time by 25%.',
      },
      {
        zh: '推动项目从 JavaScript 迁移到 TypeScript，并补齐核心模块单元测试。',
        en: 'Led the migration from JavaScript to TypeScript and added unit tests for core modules.',
      },
      {
        zh: '与设计团队共同梳理设计令牌，减少样式实现与设计稿之间的偏差。',
        en: 'Worked with designers to define design tokens, closing the gap between mockups and implementation.',
      },
    ],
    tags: localized('React', 'TypeScript', 'Redux Toolkit', 'Ant Design'),
  },
  {
    company: { zh: '青柠网络（示例）', en: 'Qingning Network (Sample)' },
    role: { zh: '初级前端工程师', en: 'Junior Frontend Engineer' },
    period: { zh: '2018.07 — 2020.06', en: 'Jul 2018 — Jun 2020' },
    location: { zh: '南京', en: 'Nanjing' },
    summary: {
      zh: '参与多个营销活动页与后台管理系统的开发，打下扎实的 HTML、CSS 与 JavaScript 基础。',
      en: 'Contributed to campaign landing pages and admin systems, building solid foundations in HTML, CSS, and JavaScript.',
    },
    highlights: [
      {
        zh: '独立完成 20+ 营销活动页，沉淀可复用的页面模板，交付周期缩短一半。',
        en: 'Delivered 20+ campaign pages independently and created reusable templates that halved turnaround time.',
      },
      {
        zh: '负责移动端适配与兼容性修复，页面在主流机型上的可用性显著提升。',
        en: 'Owned responsive adaptation and compatibility fixes, improving reliability across mainstream mobile devices.',
      },
    ],
    tags: localized('JavaScript', 'HTML / CSS', 'jQuery', {
      zh: '小程序',
      en: 'Mini Programs',
    }),
  },
]

export interface EducationItem {
  school: LocalizedText
  degree: LocalizedText
  period: LocalizedText
  detail: LocalizedText
}

export const education: EducationItem[] = [
  {
    school: {
      zh: '浙江工业大学（示例）',
      en: 'Zhejiang University of Technology (Sample)',
    },
    degree: { zh: '计算机科学与技术 · 本科', en: 'B.Eng. in Computer Science' },
    period: { zh: '2014.09 — 2018.06', en: 'Sep 2014 — Jun 2018' },
    detail: {
      zh: '主修数据结构、操作系统与 Web 开发；曾任校技术社团负责人，组织过多场前端分享。',
      en: 'Coursework in data structures, operating systems, and web development; led the campus tech club and organized frontend workshops.',
    },
  },
]

export interface ProjectItem {
  title: LocalizedText
  category: LocalizedText
  period: LocalizedText
  description: LocalizedText
  highlights: LocalizedText[]
  tags: LocalizedText[]
  /** 项目链接，留空则不显示链接 */
  link: string
}

export const projects: ProjectItem[] = [
  {
    title: { zh: '数据洞察平台', en: 'Insight Dashboard' },
    category: { zh: '企业级数据产品', en: 'Enterprise Data Product' },
    period: { zh: '2024 · 前端负责人', en: '2024 · Frontend Lead' },
    description: {
      zh: '面向零售运营团队的一站式数据分析平台，整合销售、库存与会员数据，帮助业务同学在一个工作台内完成从看数到决策的闭环。',
      en: 'An all-in-one analytics workspace for retail operations teams, bringing sales, inventory, and membership data together so people can move from question to decision in one place.',
    },
    highlights: [
      {
        zh: '设计可配置的图表与筛选器体系，新报表接入周期从 3 天缩短到半天。',
        en: 'Designed a configurable chart-and-filter system, cutting new report onboarding from three days to half a day.',
      },
      {
        zh: '通过路由级懒加载与数据缓存策略，首屏 LCP 优化至 1.8 秒。',
        en: 'Optimized LCP to 1.8s through route-level code splitting and smarter data caching.',
      },
    ],
    tags: localized('React', 'TypeScript', 'ECharts', 'TanStack Query'),
    link: '',
  },
  {
    title: { zh: 'Aurora 组件库', en: 'Aurora Design System' },
    category: { zh: '设计体系', en: 'Design System' },
    period: { zh: '2023 · 核心维护者', en: '2023 · Core Maintainer' },
    description: {
      zh: '为公司多条产品线打造的统一样式与组件库，覆盖表单、表格、弹窗等高频场景，并配套完整的文档与主题定制能力。',
      en: 'A shared component library and design language for multiple product lines, covering forms, tables, dialogs, and more — with documentation and theming built in.',
    },
    highlights: [
      {
        zh: '沉淀 40+ 业务组件，被 6 条产品线接入，重复开发减少约 40%。',
        en: 'Shipped 40+ components adopted by six product lines, reducing duplicated UI work by about 40%.',
      },
      {
        zh: '建立无障碍与视觉回归检查清单，组件一次验收通过率明显提升。',
        en: 'Introduced accessibility and visual-regression checklists that noticeably improved first-pass acceptance.',
      },
    ],
    tags: localized('React', 'Radix UI', 'Tailwind CSS', 'Storybook'),
    link: '',
  },
  {
    title: { zh: 'Daily Flow 效率工具', en: 'Daily Flow' },
    category: { zh: '个人开源项目', en: 'Open-source Side Project' },
    period: { zh: '2022 · 独立开发', en: '2022 · Solo Developer' },
    description: {
      zh: '一款轻量的浏览器待办与专注工具，支持番茄钟、标签分类与本地数据存储，目标是让每天的计划保持简单、不被打扰。',
      en: 'A lightweight browser app for tasks and focus sessions, with a Pomodoro timer, tags, and local-first storage — built to keep daily planning simple and distraction-free.',
    },
    highlights: [
      {
        zh: '完全离线可用，数据保存在本地浏览器中，无需注册账号。',
        en: 'Works fully offline with data stored in the browser — no account required.',
      },
      {
        zh: '在开源社区获得 300+ Star，并持续收到用户的改进建议。',
        en: 'Earned 300+ stars in the open-source community and a steady stream of user feedback.',
      },
    ],
    tags: localized('React', 'IndexedDB', 'PWA', 'Vite'),
    link: '',
  },
]

export interface SkillGroup {
  icon: 'code' | 'wrench' | 'pen' | 'languages'
  title: LocalizedText
  items: LocalizedText[]
}

export const skillGroups: SkillGroup[] = [
  {
    icon: 'code',
    title: { zh: '前端核心', en: 'Frontend Core' },
    items: localized(
      'React',
      'TypeScript',
      'TanStack Router',
      'TanStack Query',
      'Tailwind CSS',
      'Vite',
    ),
  },
  {
    icon: 'wrench',
    title: { zh: '工程化与质量', en: 'Engineering & Quality' },
    items: localized('Node.js', 'Monorepo', 'Vitest', 'Playwright', 'CI / CD', {
      zh: '性能优化',
      en: 'Web Performance',
    }),
  },
  {
    icon: 'pen',
    title: { zh: '设计与协作', en: 'Design & Collaboration' },
    items: localized(
      'Figma',
      'Design System',
      { zh: '无障碍设计', en: 'Accessibility' },
      { zh: '需求分析', en: 'Requirement Analysis' },
      { zh: '敏捷协作', en: 'Agile Delivery' },
    ),
  },
  {
    icon: 'languages',
    title: { zh: '语言能力', en: 'Languages' },
    items: localized(
      { zh: '中文（母语）', en: 'Chinese (Native)' },
      { zh: '英语（工作沟通）', en: 'English (Professional)' },
      { zh: '普通话（二级甲等）', en: 'Mandarin (Standard)' },
    ),
  },
]
