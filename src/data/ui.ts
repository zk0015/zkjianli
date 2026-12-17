/**
 * 页面固定文案（导航、按钮、区块标题等）的中英文版本。
 * 简历正文内容在 src/data/resume.ts。
 */

const zh = {
  nav: {
    about: '关于我',
    experience: '经历',
    projects: '项目',
    skills: '技能',
    contact: '联系',
    primary: '主导航',
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
    switchLabel: '语言切换',
    switchToZh: '中文版',
    switchToEn: '切换到英文版',
    skipToContent: '跳到主要内容',
  },
  hero: {
    contactMe: '联系我',
    savePdf: '保存为 PDF',
    socialLabel: '社交账号',
    profileTag: '个人名片',
    contactTitle: '联系方式',
    avatarAlt: '头像',
    experienceBadge: '6 年+ 产品研发经验',
  },
  sections: {
    about: {
      index: '01',
      eyebrow: '关于我',
      title: '用工程思维做产品，用产品思维写代码。',
    },
    experience: {
      index: '02',
      eyebrow: '经历',
      title: '工作与教育经历',
      description: '一段持续积累的旅程：从把功能做好，到把产品和团队带好。',
    },
    projects: {
      index: '03',
      eyebrow: '项目',
      title: '精选项目',
      description: '几个能代表我工作方式的项目，写清了背景、做法与结果。',
    },
    skills: {
      index: '04',
      eyebrow: '技能',
      title: '技能与工具',
      description: '既关注写什么代码，也关注如何让团队更高效地交付。',
    },
  },
  about: {
    factsTitle: '快速了解我',
  },
  experience: {
    workTitle: '工作经历',
    educationTitle: '教育背景',
  },
  projects: {
    viewProject: '查看项目',
  },
  contact: {
    index: '05',
    eyebrow: '联系我',
    title: '有合适的机会，或者只是想聊聊？',
    description:
      '欢迎通过邮件或微信联系我，我通常会在 1–2 个工作日内回复。也欢迎把这份简历保存为 PDF。',
    emailAction: '给我发邮件',
    channelsTitle: '联系方式',
    emailLabel: '邮箱',
    githubLabel: 'GitHub',
    wechatLabel: '微信',
    locationLabel: '所在地',
  },
  emailToast: {
    copiedTitle: '邮箱地址已复制',
    copiedDetail:
      '如果邮件应用没有自动打开，把下面的地址粘贴到你的邮箱里即可发送。',
    failedTitle: '请手动复制邮箱地址',
    failedDetail: '当前浏览器不允许自动复制，请选中下面的邮箱地址复制。',
    close: '关闭提示',
  },
  footer: {
    rights: '保留所有权利。',
    builtWith: '使用 React 与 TanStack Start 构建',
    backToTop: '回到顶部',
  },
  notFound: {
    title: '页面走丢了',
    description: '你访问的页面不存在，或者已经被移动。',
    backHome: '返回首页',
  },
  meta: {
    titleSuffix: '个人简历',
    description:
      '张可的个人简历网站：6 年前端开发经验，专注 React 生态、企业级中后台产品与组件体系建设。查看工作经历、项目、技能与联系方式。',
    ogLocale: 'zh_CN',
  },
}

const en: typeof zh = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    primary: 'Primary navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchLabel: 'Language switcher',
    switchToZh: 'Switch to Chinese',
    switchToEn: 'English version',
    skipToContent: 'Skip to main content',
  },
  hero: {
    contactMe: 'Contact me',
    savePdf: 'Save as PDF',
    socialLabel: 'Social profiles',
    profileTag: 'Profile card',
    contactTitle: 'Contact',
    avatarAlt: 'Portrait',
    experienceBadge: '6+ years building products',
  },
  sections: {
    about: {
      index: '01',
      eyebrow: 'About',
      title: 'Engineering with a product mindset.',
    },
    experience: {
      index: '02',
      eyebrow: 'Experience',
      title: 'Experience & Education',
      description:
        'A steady journey of growth — from shipping features well to helping products and teams move forward.',
    },
    projects: {
      index: '03',
      eyebrow: 'Projects',
      title: 'Selected Projects',
      description:
        'A few projects that show how I work, each with the context, the approach, and the outcome.',
    },
    skills: {
      index: '04',
      eyebrow: 'Skills',
      title: 'Skills & Tools',
      description:
        'I care about the code I write — and about helping the team deliver it more smoothly.',
    },
  },
  about: {
    factsTitle: 'Quick facts',
  },
  experience: {
    workTitle: 'Work Experience',
    educationTitle: 'Education',
  },
  projects: {
    viewProject: 'View project',
  },
  contact: {
    index: '05',
    eyebrow: 'Contact',
    title: 'Have a role in mind, or just want to chat?',
    description:
      'Reach me by email or WeChat — I usually reply within one or two business days. You are also welcome to save this page as a PDF.',
    emailAction: 'Send me an email',
    channelsTitle: 'Contact details',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    wechatLabel: 'WeChat',
    locationLabel: 'Location',
  },
  emailToast: {
    copiedTitle: 'Email address copied',
    copiedDetail:
      "If your mail app didn't open, paste the address below into your inbox and send.",
    failedTitle: 'Please copy the email address manually',
    failedDetail:
      "Your browser didn't allow automatic copying. Select the address below to copy it.",
    close: 'Dismiss',
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Built with React & TanStack Start',
    backToTop: 'Back to top',
  },
  notFound: {
    title: 'Page not found',
    description: "The page you're looking for doesn't exist or has been moved.",
    backHome: 'Back to home',
  },
  meta: {
    titleSuffix: 'Resume',
    description:
      "Zhang Ke's personal resume: frontend engineer with 6 years of experience in React, enterprise products, and design systems. Explore experience, projects, skills, and contact details.",
    ogLocale: 'en_US',
  },
}

export type UiCopy = typeof zh

export const ui: Record<'zh' | 'en', UiCopy> = { zh, en }
