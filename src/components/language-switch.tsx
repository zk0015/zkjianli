import type { Locale } from '../data/resume'
import { siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import type { ResumeTab } from '../lib/tabs'

const baseClass =
  'inline-flex h-7 min-w-10 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600'
const activeClass = 'bg-espresso-900 text-ivory-50 shadow-sm'
const inactiveClass = 'text-espresso-600 hover:text-espresso-950'

/** 切换语言时保留当前标签页（默认的“关于我”不带 hash） */
function getLanguageHref(target: Locale, activeTab: ResumeTab) {
  const base =
    target === 'zh' ? siteConfig.basePath : `${siteConfig.basePath}en/`
  return activeTab === 'about' ? base : `${base}#${activeTab}`
}

function LanguageSwitch({
  lang,
  activeTab,
}: {
  lang: Locale
  activeTab: ResumeTab
}) {
  const labels = ui[lang].nav

  return (
    <div
      role="group"
      aria-label={labels.switchLabel}
      className="no-print flex items-center gap-0.5 rounded-full border border-ivory-300 bg-ivory-50/80 p-1"
    >
      <a
        href={getLanguageHref('zh', activeTab)}
        hrefLang="zh-CN"
        title={labels.switchToZh}
        aria-current={lang === 'zh' ? 'page' : undefined}
        className={`${baseClass} ${lang === 'zh' ? activeClass : inactiveClass}`}
      >
        中
      </a>
      <a
        href={getLanguageHref('en', activeTab)}
        hrefLang="en"
        title={labels.switchToEn}
        aria-current={lang === 'en' ? 'page' : undefined}
        className={`${baseClass} ${lang === 'en' ? activeClass : inactiveClass}`}
      >
        EN
      </a>
    </div>
  )
}

export { LanguageSwitch }
