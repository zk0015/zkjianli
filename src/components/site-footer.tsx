import { ArrowUp } from 'lucide-react'
import type { Locale } from '../data/resume'
import { profile } from '../data/resume'
import { ui } from '../data/ui'

interface SiteFooterProps {
  lang: Locale
  onBackToTop: () => void
}

function SiteFooter({ lang, onBackToTop }: SiteFooterProps) {
  const labels = ui[lang].footer
  const year = new Date().getFullYear()

  return (
    <footer className="no-print border-t border-ivory-300/70">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs leading-6 text-espresso-600 sm:flex-row sm:items-center sm:px-8">
        <p>
          © {year} {profile.name[lang]}
          {lang === 'zh' ? ' · ' : '. '}
          {labels.rights}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>{labels.builtWith}</span>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              onBackToTop()
            }}
            className="inline-flex items-center gap-1.5 rounded-full font-medium text-espresso-700 transition-colors hover:text-clay-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            {labels.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
