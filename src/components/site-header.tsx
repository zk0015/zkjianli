import { useEffect, useState } from 'react'
import { ArrowUpRight, Printer } from 'lucide-react'
import type { Locale } from '../data/resume'
import { profile } from '../data/resume'
import { ui } from '../data/ui'
import { resumeTabs } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'
import { LanguageSwitch } from './language-switch'

interface SiteHeaderProps {
  lang: Locale
  activeTab: ResumeTab
  onSelectTab: (tab: ResumeTab) => void
  onHome: () => void
  onPrint: () => void
}

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function SiteHeader({
  lang,
  activeTab,
  onSelectTab,
  onHome,
  onPrint,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = ui[lang]

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function handleSelect(tab: ResumeTab) {
    setMenuOpen(false)
    onSelectTab(tab)
  }

  function handleHome() {
    setMenuOpen(false)
    onHome()
  }

  return (
    <header className="site-header no-print" id="siteHeader">
      <div className="header-inner">
        <button
          type="button"
          className="logo"
          onClick={handleHome}
          aria-label={`${profile.name[lang]} · ${copy.brand.tagline}`}
        >
          <span className="logo-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="logo-divider" aria-hidden="true" />
          <span className="logo-text">
            <span className="logo-name">{profile.name[lang]}</span>
            <span className="logo-sub">{copy.brand.tagline}</span>
          </span>
        </button>

        <nav className="main-nav" aria-label={copy.nav.primary}>
          {resumeTabs.map((tab, index) => {
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                type="button"
                className={`nav-item${isActive ? ' active' : ''}`}
                onClick={() => handleSelect(tab)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="nav-index" aria-hidden="true">
                  {pad2(index)}
                </span>
                {copy.nav[tab]}
              </button>
            )
          })}
        </nav>

        <div className="header-actions">
          <LanguageSwitch lang={lang} activeTab={activeTab} />
          <button
            type="button"
            className="btn btn-lime btn-sm header-cta"
            onClick={() => handleSelect('contact')}
          >
            {copy.brand.cta}
            <ArrowUpRight className="icon icon-arrow-up" />
          </button>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            <span className="menu-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobileNav"
        className={`mobile-nav${menuOpen ? ' open' : ''}`}
        aria-label={copy.nav.primary}
      >
        {resumeTabs.map((tab, index) => {
          const isActive = tab === activeTab
          return (
            <button
              key={tab}
              type="button"
              className={`nav-item${isActive ? ' active' : ''}`}
              onClick={() => handleSelect(tab)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-index" aria-hidden="true">
                {pad2(index)}
              </span>
              {copy.nav[tab]}
            </button>
          )
        })}
        <div className="mobile-nav-foot">
          <button
            type="button"
            className="btn btn-lime btn-sm"
            onClick={() => handleSelect('contact')}
          >
            {copy.brand.cta}
            <ArrowUpRight className="icon icon-arrow-up" />
          </button>
          <button
            type="button"
            className="btn btn-paper btn-sm"
            onClick={() => {
              setMenuOpen(false)
              onPrint()
            }}
          >
            <Printer className="icon" />
            {copy.hero.savePdf}
          </button>
        </div>
      </nav>
    </header>
  )
}

export { SiteHeader }
