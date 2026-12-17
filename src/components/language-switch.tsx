import { Link } from '@tanstack/react-router'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'

const baseClass =
  'inline-flex h-7 min-w-10 items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600'
const activeClass = 'bg-espresso-900 text-ivory-50 shadow-sm'
const inactiveClass = 'text-espresso-600 hover:text-espresso-950'

function LanguageSwitch({ lang }: { lang: Locale }) {
  const labels = ui[lang].nav

  return (
    <div
      role="group"
      aria-label={labels.switchLabel}
      className="no-print flex items-center gap-0.5 rounded-full border border-ivory-300 bg-ivory-50/80 p-1"
    >
      <Link
        to="/"
        title={labels.switchToZh}
        aria-current={lang === 'zh' ? 'page' : undefined}
        className={`${baseClass} ${lang === 'zh' ? activeClass : inactiveClass}`}
      >
        中
      </Link>
      <Link
        to="/en"
        title={labels.switchToEn}
        aria-current={lang === 'en' ? 'page' : undefined}
        className={`${baseClass} ${lang === 'en' ? activeClass : inactiveClass}`}
      >
        EN
      </Link>
    </div>
  )
}

export { LanguageSwitch }
