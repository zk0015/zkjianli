import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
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
}

function SiteHeader({ lang, activeTab, onSelectTab, onHome }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const labels = ui[lang].nav

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="no-print sticky top-0 z-50 border-b border-ivory-300/70 bg-ivory-50/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            closeMenu()
            onHome()
          }}
          className="group flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-900 font-serif text-sm font-semibold tracking-wide text-ivory-50 transition-colors duration-300 group-hover:bg-clay-700">
            {profile.initials}
          </span>
          <span className="font-serif text-lg font-semibold tracking-wide text-espresso-950">
            {profile.name[lang]}
          </span>
        </a>

        <nav aria-label={labels.primary} className="hidden md:block">
          <ul className="flex items-center gap-7">
            {resumeTabs.map((tab) => {
              const isActive = tab === activeTab
              return (
                <li key={tab}>
                  <a
                    href={`#${tab}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      onSelectTab(tab)
                    }}
                    className={`relative text-sm font-medium transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-clay-600 after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-clay-700 after:w-full'
                        : 'text-espresso-600 after:w-0 hover:text-espresso-950 hover:after:w-full'
                    }`}
                  >
                    {labels[tab]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} activeTab={activeTab} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-50/80 text-espresso-800 transition-colors hover:border-clay-500/50 hover:text-clay-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600 md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4.5 w-4.5" />
            ) : (
              <Menu aria-hidden="true" className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobileNav"
        aria-label={labels.primary}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`grid overflow-hidden bg-ivory-50 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 motion-safe:ease-out md:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] border-t border-ivory-300/70 opacity-100'
            : 'grid-rows-[0fr] border-t-0 opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
            {resumeTabs.map((tab) => {
              const isActive = tab === activeTab
              return (
                <li key={tab}>
                  <a
                    href={`#${tab}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      closeMenu()
                      onSelectTab(tab)
                    }}
                    className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-ivory-200 text-espresso-950'
                        : 'text-espresso-700 hover:bg-ivory-200 hover:text-espresso-950'
                    }`}
                  >
                    {labels[tab]}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export { SiteHeader }
