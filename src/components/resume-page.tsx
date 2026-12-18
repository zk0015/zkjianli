import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '../data/resume'
import { projects } from '../data/resume'
import { ui } from '../data/ui'
import { defaultResumeTab, isResumeTab } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'
import { AboutSection } from './about-section'
import { ContactSection } from './contact-section'
import { EmailToast } from './email-toast'
import { ExperienceSection } from './experience-section'
import { Hero } from './hero'
import { HomeSection } from './home-section'
import { ProjectDialog } from './project-dialog'
import { ProjectsSection } from './projects-section'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { SkillsSection } from './skills-section'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ResumePage({ lang }: { lang: Locale }) {
  const [activeTab, setActiveTab] = useState<ResumeTab>(defaultResumeTab)
  const [projectIndex, setProjectIndex] = useState<number | null>(null)
  const panelWrapRef = useRef<HTMLDivElement>(null)

  const scrollToPanel = useCallback(
    (tab: ResumeTab, behavior: ScrollBehavior) => {
      if (tab === defaultResumeTab) {
        window.scrollTo({ top: 0, behavior })
        return
      }
      const header = document.getElementById('siteHeader')
      const wrap = panelWrapRef.current
      if (!wrap) return
      const headerHeight = header ? header.getBoundingClientRect().height : 0
      const top =
        wrap.getBoundingClientRect().top + window.scrollY - headerHeight - 2
      window.scrollTo({ top: Math.max(0, top), behavior })
    },
    [],
  )

  const selectTab = useCallback(
    (tab: ResumeTab) => {
      setActiveTab(tab)
      const base = `${window.location.pathname}${window.location.search}`
      window.history.replaceState(
        window.history.state,
        '',
        tab === defaultResumeTab ? base : `${base}#${tab}`,
      )
      const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'
      window.requestAnimationFrame(() => scrollToPanel(tab, behavior))
    },
    [scrollToPanel],
  )

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    const initialHash = window.location.hash.slice(1)
    if (isResumeTab(initialHash) && initialHash !== defaultResumeTab) {
      setActiveTab(initialHash)
      window.requestAnimationFrame(() => scrollToPanel(initialHash, 'auto'))
    }

    function handleHashChange() {
      const hash = window.location.hash.slice(1)
      if (isResumeTab(hash)) {
        setActiveTab(hash)
        scrollToPanel(hash, prefersReducedMotion() ? 'auto' : 'smooth')
      } else if (hash === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [scrollToPanel])

  const activeProject =
    projectIndex !== null ? projects[projectIndex] ?? null : null

  return (
    <div className="site-shell">
      <a href="#main" className="skip-link no-print">
        {ui[lang].nav.skipToContent}
      </a>
      <SiteHeader
        lang={lang}
        activeTab={activeTab}
        onSelectTab={selectTab}
        onHome={() => selectTab(defaultResumeTab)}
        onPrint={() => window.print()}
      />
      <main id="main">
        <Hero lang={lang} onSelectTab={selectTab} />
        <div ref={panelWrapRef} id="panelWrap" className="panel-wrap">
          <section
            id="panel-home"
            data-panel="home"
            className={`panel${activeTab === 'home' ? ' active' : ''}`}
            hidden={activeTab !== 'home'}
          >
            <HomeSection lang={lang} onSelectTab={selectTab} />
          </section>
          <section
            id="panel-about"
            data-panel="about"
            className={`panel${activeTab === 'about' ? ' active' : ''}`}
            hidden={activeTab !== 'about'}
          >
            <AboutSection lang={lang} />
          </section>
          <section
            id="panel-experience"
            data-panel="experience"
            className={`panel${activeTab === 'experience' ? ' active' : ''}`}
            hidden={activeTab !== 'experience'}
          >
            <ExperienceSection lang={lang} />
          </section>
          <section
            id="panel-projects"
            data-panel="projects"
            className={`panel${activeTab === 'projects' ? ' active' : ''}`}
            hidden={activeTab !== 'projects'}
          >
            <ProjectsSection lang={lang} onOpenProject={setProjectIndex} />
          </section>
          <section
            id="panel-skills"
            data-panel="skills"
            className={`panel${activeTab === 'skills' ? ' active' : ''}`}
            hidden={activeTab !== 'skills'}
          >
            <SkillsSection lang={lang} />
          </section>
          <section
            id="panel-contact"
            data-panel="contact"
            className={`panel${activeTab === 'contact' ? ' active' : ''}`}
            hidden={activeTab !== 'contact'}
          >
            <ContactSection lang={lang} />
          </section>
        </div>
      </main>
      <SiteFooter
        lang={lang}
        variant="resume"
        onSelectTab={selectTab}
        onBackToTop={scrollToTop}
      />
      <ProjectDialog
        lang={lang}
        project={activeProject}
        projectIndex={projectIndex ?? 0}
        onClose={() => setProjectIndex(null)}
      />
      <EmailToast lang={lang} />
    </div>
  )
}

export { ResumePage }
