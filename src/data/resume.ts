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
  name: { zh: '张锟', en: 'Zhang Kun' },
  initials: 'ZK',
  role: { zh: 'AI工程师', en: 'AI Engineer' },
  greeting: { zh: '你好，我是', en: "Hello, I'm" },
  headline: {
    zh: '把复杂的想法，做成清晰、好用的产品。',
    en: 'Turning complex ideas into clear, useful products.',
  },
  summary: {
    zh: '7 年工作经验，目前专注于 AI 工作流、前端 AI 的部署操作与环境维护，包括但不限于 AI 短剧、AI 电商、AI 软件应用与开发。',
    en: '7 years of work experience, currently focused on AI workflows, frontend AI deployment and environment maintenance — including AI short dramas, AI e-commerce, and AI software application development.',
  },
  /** 「关于我」与概览 03 使用的短简介 */
  shortBio: {
    zh: 'AI 工程师，7 年工作经验，目前专注于 AI 工作流、前端 AI 的部署与环境维护，也在探索 AI 短剧、AI 电商与 AI 软件应用。在这里记录我的思考与实践，欢迎交流。',
    en: 'AI engineer with seven years of work experience, currently focused on AI workflows, frontend AI deployment, and environment maintenance — and exploring AI short dramas, AI e-commerce, and AI software applications. I write here about what I learn and build.',
  },
  location: { zh: '中国 · 泉州', en: 'Quanzhou, China' },
  availability: { zh: '开放新的工作机会', en: 'Open to new opportunities' },
  /** 可选头像：把图片放进 public 目录（例如 public/avatar.jpg），这里填 'avatar.jpg'；留空时显示姓名首字母 */
  avatar: '',
  stats: [
    { value: '7+', label: { zh: '年工作经验', en: 'Years of experience' } },
    { value: '20+', label: { zh: '交付项目', en: 'Projects delivered' } },
    { value: '3', label: { zh: '个行业领域', en: 'Industries served' } },
  ],
}

export const channels = {
  email: '839919098@qq.com',
  github: 'https://github.com/zk0015',
  githubLabel: 'zk0015',
  wechat: 'xjmlovexb',
}

export const about = {
  paragraphs: [
    {
      zh: '我是一名有 7 年工作经验的技术从业者，目前专注于 AI 工作流、前端 AI 的部署操作与环境维护，以及 AI 短剧、AI 电商、AI 软件应用与开发。',
      en: "I'm a developer with seven years of work experience, currently focused on AI workflows, frontend AI deployment and environment maintenance, as well as AI short dramas, AI e-commerce, and AI software application development.",
    },
    {
      zh: '比起单纯地完成需求，我更在意一件事：用户是否真的用得顺手。因此我习惯在动手前先理解业务目标，在实现时兼顾可维护性与体验细节，也乐于把经验沉淀成组件、规范和文档，帮助团队一起成长。',
      en: 'More than checking off tickets, I care whether people can actually use what we build with ease. I like to understand the business goal first, balance maintainability with craft in the implementation, and turn what I learn into components, guidelines, and docs that help the whole team move faster.',
    },
  ],
  facts: [
    {
      label: { zh: '所在地', en: 'Location' },
      value: { zh: '中国 · 泉州', en: 'Quanzhou, China' },
    },
    {
      label: { zh: '工作年限', en: 'Experience' },
      value: { zh: '7 年', en: '7 years' },
    },
    {
      label: { zh: '语言', en: 'Languages' },
      value: { zh: '中文（母语）', en: 'Chinese (native)' },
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
    company: {
      zh: '源之宇宙（福建）科技集团有限公司',
      en: 'Yuanzhi Yuzhou (Fujian) Technology Group Co., Ltd.',
    },
    role: { zh: '商务', en: 'Business Development' },
    period: { zh: '2024.06 — 2026.03', en: 'Jun 2024 — Mar 2026' },
    location: { zh: '福建', en: 'Fujian' },
    summary: {
      zh: '负责客户开发与维护，依托公司提供的客源并主动拓展社交平台渠道，了解客户需求并跟进合作全流程。',
      en: 'Responsible for client acquisition and relationship management, developing leads from company-provided sources and social platforms, understanding client needs, and following through on cooperation.',
    },
    highlights: [
      {
        zh: '依托公司提供的客源，并通过各大社交平台主动寻找潜在客户，持续拓展客户资源。',
        en: 'Developed clients from company-provided leads and proactively sourced new prospects across major social platforms.',
      },
      {
        zh: '维护客户关系，深入了解客户需求，及时响应并处理客户问题。',
        en: 'Maintained client relationships, gained a clear understanding of client needs, and responded to and resolved client issues in a timely manner.',
      },
      {
        zh: '跟进客户合作全流程，协调处理合作中的问题，推动合作顺利达成。',
        en: 'Followed the full cooperation process with clients, coordinated solutions to issues along the way, and helped bring partnerships to completion.',
      },
    ],
    tags: localized(
      { zh: '客户开发', en: 'Client Acquisition' },
      { zh: '客户维护', en: 'Client Relationship Management' },
      { zh: '社交平台获客', en: 'Social Media Prospecting' },
      { zh: '需求沟通', en: 'Needs Communication' },
      { zh: '合作跟进', en: 'Partnership Follow-up' },
    ),
  },
  {
    company: { zh: '泉州达利彩印有限公司', en: 'Quanzhou Dali Color Printing Co., Ltd.' },
    role: { zh: '品控员', en: 'Quality Control Inspector' },
    period: { zh: '2020.07 — 2024.03', en: 'Jul 2020 — Mar 2024' },
    location: { zh: '泉州', en: 'Quanzhou' },
    summary: {
      zh: '负责产品质量管理与日常巡检，及时发现并处理质量异常，保障产品品质稳定。',
      en: 'Responsible for quality management and daily inspections, identifying and handling quality issues in a timely manner to keep product quality consistent.',
    },
    highlights: [
      {
        zh: '按质量标准开展日常巡检，监控生产过程中的产品品质。',
        en: 'Carried out daily inspections against quality standards and monitored product quality throughout production.',
      },
      {
        zh: '及时发现并上报质量异常，跟进异常处理与整改闭环。',
        en: 'Identified and reported quality anomalies promptly, following up on handling and corrective actions until closure.',
      },
      {
        zh: '参与日常质量管理工作，确保产品符合质量要求。',
        en: 'Took part in day-to-day quality management to ensure products met quality requirements.',
      },
    ],
    tags: localized(
      { zh: '质量管理', en: 'Quality Management' },
      { zh: '日常巡检', en: 'Daily Inspection' },
      { zh: '异常处理', en: 'Issue Handling' },
      { zh: '品质控制', en: 'Quality Control' },
    ),
  },
  {
    company: { zh: '福建晶安光电有限公司', en: 'Fujian Jingan Optoelectronics Co., Ltd.' },
    role: { zh: '设备维修保养工程师', en: 'Equipment Maintenance Engineer' },
    period: { zh: '2019.07 — 2020.02', en: 'Jul 2019 — Feb 2020' },
    location: { zh: '福建', en: 'Fujian' },
    summary: {
      zh: '负责设备的维修与保养，保障设备正常运行。',
      en: 'Responsible for equipment repair and maintenance to keep equipment running properly.',
    },
    highlights: [
      {
        zh: '负责设备的日常维修与故障处理，保障设备正常运行。',
        en: 'Handled routine equipment repair and troubleshooting to keep equipment running properly.',
      },
      {
        zh: '执行设备定期保养工作，降低设备故障风险。',
        en: 'Performed scheduled equipment maintenance to reduce the risk of breakdowns.',
      },
    ],
    tags: localized(
      { zh: '设备维修', en: 'Equipment Repair' },
      { zh: '设备保养', en: 'Equipment Maintenance' },
      { zh: '故障处理', en: 'Troubleshooting' },
    ),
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
      zh: '泉州职业技术大学',
      en: 'Quanzhou Vocational and Technical University',
    },
    degree: {
      zh: '工业机器人 · 专科',
      en: 'Industrial Robotics · Associate Degree',
    },
    period: { zh: '2017.09 — 2019.06', en: 'Sep 2017 — Jun 2019' },
    // 暂无真实描述，留空时页面不显示该段（原来的示例描述已移除）
    detail: { zh: '', en: '' },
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
