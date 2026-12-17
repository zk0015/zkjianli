import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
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

// 服务端渲染阶段没有布局信息，降级为 useEffect，避免 React 的 useLayoutEffect 警告
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

const tabIcons: Record<ResumeTab, typeof UserRound> = {
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: FolderKanban,
  skills: Wrench,
  contact: Mail,
}

const tabBaseClass =
  'pressable relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600 sm:px-4'
const tabActiveClass = 'text-ivory-50'
const tabInactiveClass =
  'text-espresso-600 hover:bg-ivory-200/70 hover:text-espresso-950'

interface IndicatorBox {
  left: number
  top: number
  width: number
  height: number
}

interface ResumeTabsProps {
  lang: Locale
  activeTab: ResumeTab
  onSelectTab: (tab: ResumeTab) => void
}

/**
 * 标签式导航：Hero 下方的一排标签负责切换板块，同一时间只显示一个面板。
 * 所有面板都会预渲染在 HTML 中（非当前面板用 display:none 隐藏），打印时全部展开。
 */
function ResumeTabs({ lang, activeTab, onSelectTab }: ResumeTabsProps) {
  const labels = ui[lang].nav
  const listRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<
    Partial<Record<ResumeTab, HTMLButtonElement | null>>
  >({})
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null)
  const [isStuck, setIsStuck] = useState(false)

  const panels: Record<ResumeTab, ReactNode> = {
    about: <AboutSection lang={lang} />,
    experience: <ExperienceSection lang={lang} />,
    projects: <ProjectsSection lang={lang} />,
    skills: <SkillsSection lang={lang} />,
    contact: <ContactSection lang={lang} />,
  }

  const updateIndicator = useCallback(() => {
    const list = listRef.current
    const button = buttonRefs.current[activeTab]
    if (!list || !button) return
    const next: IndicatorBox = {
      left: button.offsetLeft - list.clientLeft,
      top: button.offsetTop - list.clientTop,
      width: button.offsetWidth,
      height: button.offsetHeight,
    }
    setIndicator((prev) =>
      prev &&
      prev.left === next.left &&
      prev.top === next.top &&
      prev.width === next.width &&
      prev.height === next.height
        ? prev
        : next,
    )
  }, [activeTab])

  // 在浏览器绘制前测好滑块位置，避免首屏闪烁和位置跳动
  useIsomorphicLayoutEffect(() => {
    updateIndicator()
  }, [updateIndicator, lang])

  // 字体加载、窗口缩放、语言切换导致标签宽度变化时，重新对齐滑块
  useEffect(() => {
    const list = listRef.current
    const button = buttonRefs.current[activeTab]
    if (!list || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => updateIndicator())
    observer.observe(list)
    if (button) observer.observe(button)
    return () => observer.disconnect()
  }, [activeTab, lang, updateIndicator])

  // 移动端标签栏可横向滚动：切到靠后的标签时，把它滚到可见区域中间
  useEffect(() => {
    const list = listRef.current
    const button = buttonRefs.current[activeTab]
    if (!list || !button) return
    const start = button.offsetLeft - list.clientLeft
    const end = start + button.offsetWidth
    const viewStart = list.scrollLeft
    const viewEnd = viewStart + list.clientWidth
    if (start < viewStart || end > viewEnd) {
      const target = Math.max(
        0,
        start - (list.clientWidth - button.offsetWidth) / 2,
      )
      list.scrollTo({
        left: target,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      })
    }
  }, [activeTab, lang])

  // 标签栏吸附到顶部后加深阴影、加上陶土色描边
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        setIsStuck(!entry.isIntersecting)
      },
      { rootMargin: '-76px 0px 0px 0px', threshold: 0 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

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
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="no-print pointer-events-none h-px w-full"
      />
      <div className="no-print pointer-events-none sticky top-[4.5rem] z-30 px-5 sm:px-8">
        <div
          ref={listRef}
          role="tablist"
          aria-label={labels.tabsLabel}
          data-resume-tabs
          data-stuck={isStuck}
          onKeyDown={handleKeyDown}
          className={`tabDock tabScroll pointer-events-auto relative mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border p-1.5 backdrop-blur-md ${
            isStuck
              ? 'border-clay-200/80 bg-ivory-50/95 shadow-[0_26px_50px_-24px_rgba(68,40,22,0.6)]'
              : 'border-ivory-300/90 bg-ivory-50/90 shadow-[0_18px_44px_-28px_rgba(68,40,22,0.5)]'
          }`}
        >
          {indicator ? (
            <span
              aria-hidden="true"
              className="tabIndicator"
              style={{
                top: indicator.top,
                height: indicator.height,
                width: indicator.width,
                transform: `translateX(${indicator.left}px)`,
              }}
            />
          ) : null}

          {resumeTabs.map((tab) => {
            const Icon = tabIcons[tab]
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                ref={(node) => {
                  buttonRefs.current[tab] = node
                }}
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
