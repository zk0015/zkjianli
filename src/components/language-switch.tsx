import type { Locale } from '../data/resume'
import { siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import type { ResumeTab } from '../lib/tabs'
import { defaultResumeTab } from '../lib/tabs'

/** 切换语言时保留当前标签页（默认的“概览”不带 hash） */
function getLanguageHref(target: Locale, activeTab: ResumeTab) {
  const base =
    target === 'zh' ? siteConfig.basePath : `${siteConfig.basePath}en/`
  return activeTab === defaultResumeTab ? base : `${base}#${activeTab}`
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
      className="lang-switch no-print"
    >
      <a
        href={getLanguageHref('zh', activeTab)}
        hrefLang="zh-CN"
        title={labels.switchToZh}
        aria-current={lang === 'zh' ? 'page' : undefined}
        className={lang === 'zh' ? 'active' : undefined}
      >
        中
      </a>
      <a
        href={getLanguageHref('en', activeTab)}
        hrefLang="en"
        title={labels.switchToEn}
        aria-current={lang === 'en' ? 'page' : undefined}
        className={lang === 'en' ? 'active' : undefined}
      >
        EN
      </a>
    </div>
  )
}

export { LanguageSwitch }
