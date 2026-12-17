import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { AboutSection } from './about-section'
import { ContactSection } from './contact-section'
import { EmailToast } from './email-toast'
import { ExperienceSection } from './experience-section'
import { Hero } from './hero'
import { ProjectsSection } from './projects-section'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { SkillsSection } from './skills-section'

function ResumePage({ lang }: { lang: Locale }) {
  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso-900 focus:px-4 focus:py-2 focus:text-sm focus:text-ivory-50"
      >
        {ui[lang].nav.skipToContent}
      </a>
      <SiteHeader lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <ExperienceSection lang={lang} />
        <ProjectsSection lang={lang} />
        <SkillsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <SiteFooter lang={lang} />
      <EmailToast lang={lang} />
    </div>
  )
}

export { ResumePage }
