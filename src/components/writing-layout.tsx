import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { profile, siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import { defaultResumeTab, resumeTabs } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'
import { SiteFooter } from './site-footer'

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function resumeHref(tab: ResumeTab) {
  return tab === defaultResumeTab
    ? siteConfig.basePath
    : `${siteConfig.basePath}#${tab}`
}

interface WritingLayoutProps {
  /** 当前文章路径（不含 basePath），用于语言切换里的中文链接 */
  currentPath: string
  children: ReactNode
}

function WritingLayout({ currentPath, children }: WritingLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = ui.zh
  const zhHref = `${siteConfig.basePath}${currentPath.replace(/^\//, '')}`
  const enHref = `${siteConfig.basePath}en/#about`
  const activeTab: ResumeTab = 'about'

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <div className="site-shell writing-page-shell">
      <header className="site-header no-print" id="siteHeader">
        <div className="header-inner">
          <a
            className="logo"
            href={siteConfig.basePath}
            aria-label={`${profile.name.zh} · ${copy.brand.tagline}`}
          >
            <span className="logo-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span className="logo-divider" aria-hidden="true" />
            <span className="logo-text">
              <span className="logo-name">{profile.name.zh}</span>
              <span className="logo-sub">{copy.brand.tagline}</span>
            </span>
          </a>

          <nav className="main-nav" aria-label={copy.nav.primary}>
            {resumeTabs.map((tab, index) => {
              const isActive = tab === activeTab
              return (
                <a
                  key={tab}
                  href={resumeHref(tab)}
                  className={`nav-item${isActive ? ' active' : ''}`}
                >
                  <span className="nav-index" aria-hidden="true">
                    {pad2(index)}
                  </span>
                  {copy.nav[tab]}
                </a>
              )
            })}
          </nav>

          <div className="header-actions">
            <div
              role="group"
              aria-label={copy.nav.switchLabel}
              className="lang-switch no-print"
            >
              <a
                href={zhHref}
                hrefLang="zh-CN"
                title={copy.nav.switchToZh}
                aria-current="page"
                className="active"
              >
                中
              </a>
              <a
                href={enHref}
                hrefLang="en"
                title={copy.nav.switchToEn}
              >
                EN
              </a>
            </div>
            <a
              href={`${siteConfig.basePath}#contact`}
              className="btn btn-lime btn-sm header-cta"
            >
              {copy.brand.cta}
              <ArrowUpRight className="icon icon-arrow-up" />
            </a>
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
              <a
                key={tab}
                href={resumeHref(tab)}
                className={`nav-item${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-index" aria-hidden="true">
                  {pad2(index)}
                </span>
                {copy.nav[tab]}
              </a>
            )
          })}
          <div className="mobile-nav-foot">
            <a
              href={`${siteConfig.basePath}#contact`}
              className="btn btn-lime btn-sm"
              onClick={() => setMenuOpen(false)}
            >
              {copy.brand.cta}
              <ArrowUpRight className="icon icon-arrow-up" />
            </a>
            <a
              href={siteConfig.basePath}
              className="btn btn-paper btn-sm"
              onClick={() => setMenuOpen(false)}
            >
              {copy.nav.home}
            </a>
          </div>
        </nav>
      </header>

      <main id="main">{children}</main>

      <SiteFooter lang="zh" variant="page" />
    </div>
  )
}

export { WritingLayout }
