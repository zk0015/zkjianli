import {
  BriefcaseBusiness,
  FolderKanban,
  Mail,
  UserRound,
  Wrench,
} from 'lucide-react'
import type { KeyboardEvent, ReactNode } from 'react'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { resumeTabs } from '../lib/tabs'
import type { ResumeTab } from '../lib/tabs'
import { AboutSection } from './about-section'
import { ContactSection } from './contact-section'
import { ExperienceSection } from './experience-section'
import { ProjectsSection } from './projects-section'
import { SkillsSection } from './skills-section'

const tabIcons: Record<ResumeTab, typeof UserRound> = {
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: FolderKanban,
  skills: Wrench,
  contact: Mail,
}

const tabBaseClass =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600 sm:px-4'
const tabActiveClass =
  'bg-espresso-900 text-ivory-50 shadow-[0_10px_24px_-14px_rgba(44,33,27,0.8)]'
const tabInactiveClass =
  'text-espresso-600 hover:bg-ivory-200/70 hover:text-espresso-950'

interface ResumeTabsProps {
  lang: Locale
  activeTab: ResumeTab
  onSelectTab: (tab: ResumeTab) => void
}

/**
 * 标签式导航：Hero 下方的一排标签负责切换板块，同一时间只显示一个面板。
 * 所有面板都会预渲染在 HTML 中（非当前面板用 hidden 隐藏），打印时全部展开。
 */
function ResumeTabs({ lang, activeTab, onSelectTab }: ResumeTabsProps) {
  const labels = ui[lang].nav

  const panels: Record<ResumeTab, ReactNode> = {
    about: <AboutSection lang={lang} />,
    experience: <ExperienceSection lang={lang} />,
    projects: <ProjectsSection lang={lang} />,
    skills: <SkillsSection lang={lang} />,
    contact: <ContactSection lang={lang} />,
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = resumeTabs.indexOf(activeTab)
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % resumeTabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + resumeTabs.length) % resumeTabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = resumeTabs.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    const nextTab = resumeTabs[nextIndex]
    onSelectTab(nextTab)
    document.getElementById(`tab-${nextTab}`)?.focus()
  }

  return (
    <>
      <div className="no-print pointer-events-none sticky top-[4.5rem] z-30 px-5 sm:px-8">
        <div
          role="tablist"
          aria-label={labels.tabsLabel}
          data-resume-tabs
          onKeyDown={handleKeyDown}
          className="tabScroll pointer-events-auto mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border border-ivory-300/90 bg-ivory-50/90 p-1.5 shadow-[0_18px_44px_-28px_rgba(68,40,22,0.5)] backdrop-blur-md"
        >
          {resumeTabs.map((tab) => {
            const Icon = tabIcons[tab]
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                id={`tab-${tab}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab(tab)}
                className={`${tabBaseClass} ${isActive ? tabActiveClass : tabInactiveClass}`}
              >
                <Icon aria-hidden="true" className="hidden h-4 w-4 sm:block" />
                <span>{labels[tab]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {resumeTabs.map((tab) => (
        <div
          key={tab}
          id={`panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          data-active={activeTab === tab}
          className="resumeTabPanel"
        >
          {panels[tab]}
        </div>
      ))}
    </>
  )
}

export { ResumeTabs }
