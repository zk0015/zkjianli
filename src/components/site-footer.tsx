import { ArrowUp } from 'lucide-react'
import type { Locale } from '../data/resume'
import { profile, siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import { defaultResumeTab, resumeTabs } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'

interface SiteFooterProps {
  lang: Locale
  variant?: 'resume' | 'page'
  onSelectTab?: (tab: ResumeTab) => void
  onBackToTop?: () => void
}

function resumeHref(tab: ResumeTab) {
  return tab === defaultResumeTab
    ? siteConfig.basePath
    : `${siteConfig.basePath}#${tab}`
}

function SiteFooter({
  lang,
  variant = 'resume',
  onSelectTab,
  onBackToTop,
}: SiteFooterProps) {
  const copy = ui[lang]
  const labels = copy.footer
  const year = new Date().getFullYear()

  function handleTop() {
    if (onBackToTop) {
      onBackToTop()
      return
    }
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <footer className="site-footer">
      <div className="footer-checker" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo" aria-hidden="true">
            {profile.initials}
          </span>
          <p className="footer-copy">
            <strong>
              © {year} {profile.name[lang]}. {labels.rights}
            </strong>
            <br />
            <span className="footer-tag">{profile.headline[lang]}</span>
          </p>
        </div>

        <nav className="footer-nav" aria-label={labels.navLabel}>
          {resumeTabs.map((tab) =>
            variant === 'page' ? (
              <a key={tab} href={resumeHref(tab)}>
                {copy.nav[tab]}
              </a>
            ) : (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab?.(tab)}
              >
                {copy.nav[tab]}
              </button>
            ),
          )}
        </nav>

        <div className="footer-right">
          <span className="footer-meta">{labels.builtWith}</span>
          <button
            type="button"
            className="to-top"
            onClick={handleTop}
            aria-label={labels.backToTop}
            title={labels.backToTop}
          >
            <ArrowUp className="icon" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
