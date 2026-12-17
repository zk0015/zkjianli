import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { Locale } from '../data/resume'
import { profile } from '../data/resume'
import { ui } from '../data/ui'
import { LanguageSwitch } from './language-switch'

function getNavItems(lang: Locale) {
  const labels = ui[lang].nav
  return [
    { href: '#about', label: labels.about },
    { href: '#experience', label: labels.experience },
    { href: '#projects', label: labels.projects },
    { href: '#skills', label: labels.skills },
    { href: '#contact', label: labels.contact },
  ]
}

function SiteHeader({ lang }: { lang: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const labels = ui[lang].nav
  const navItems = getNavItems(lang)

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
          onClick={closeMenu}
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
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative text-sm font-medium text-espresso-600 transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-clay-600 after:transition-all after:duration-300 hover:text-espresso-950 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} />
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

      {menuOpen ? (
        <nav
          id="mobileNav"
          aria-label={labels.primary}
          className="border-t border-ivory-300/70 bg-ivory-50 md:hidden"
        >
          <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-espresso-700 transition-colors hover:bg-ivory-200 hover:text-espresso-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

export { SiteHeader }
