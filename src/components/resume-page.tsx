import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { isResumeTab } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'
import { EmailToast } from './email-toast'
import { Hero } from './hero'
import { ResumeTabs } from './resume-tabs'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ResumePage({ lang }: { lang: Locale }) {
  const [activeTab, setActiveTab] = useState<ResumeTab>('about')
  const tabsRef = useRef<HTMLDivElement>(null)

  const scrollToTabs = useCallback((behavior: ScrollBehavior) => {
    tabsRef.current?.scrollIntoView({ behavior, block: 'start' })
  }, [])

  const selectTab = useCallback(
    (tab: ResumeTab) => {
      setActiveTab(tab)
      // 把当前标签写进地址栏（默认的“关于我”不带 hash），方便刷新和分享时停留在同一板块
      const base = `${window.location.pathname}${window.location.search}`
      window.history.replaceState(
        window.history.state,
        '',
        tab === 'about' ? base : `${base}#${tab}`,
      )
      window.requestAnimationFrame(() => {
        scrollToTabs(prefersReducedMotion() ? 'auto' : 'smooth')
      })
    },
    [scrollToTabs],
  )

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    const initialHash = window.location.hash.slice(1)
    if (isResumeTab(initialHash) && initialHash !== 'about') {
      setActiveTab(initialHash)
      window.requestAnimationFrame(() => scrollToTabs('auto'))
    }

    function handleHashChange() {
      const hash = window.location.hash.slice(1)
      if (isResumeTab(hash)) {
        setActiveTab(hash)
        scrollToTabs(prefersReducedMotion() ? 'auto' : 'smooth')
      } else if (hash === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [scrollToTabs])

  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso-900 focus:px-4 focus:py-2 focus:text-sm focus:text-ivory-50"
      >
        {ui[lang].nav.skipToContent}
      </a>
      <SiteHeader
        lang={lang}
        activeTab={activeTab}
        onSelectTab={selectTab}
        onHome={scrollToTop}
      />
      <main id="main">
        <Hero lang={lang} onSelectTab={selectTab} />
        <div ref={tabsRef} id="resumeTabs" className="scroll-mt-[4.5rem]">
          <ResumeTabs
            lang={lang}
            activeTab={activeTab}
            onSelectTab={selectTab}
          />
        </div>
      </main>
      <SiteFooter lang={lang} onBackToTop={scrollToTop} />
      <EmailToast lang={lang} />
    </div>
  )
}

export { ResumePage }
