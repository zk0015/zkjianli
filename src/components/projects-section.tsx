import { ArrowUpRight, Blocks, LayoutDashboard, Timer } from 'lucide-react'
import { projects } from '../data/resume'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const projectIcons = [LayoutDashboard, Blocks, Timer]

function ProjectsSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.projects

  return (
    <section id="projects" className="pt-10 pb-20 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length]
            return (
              <Reveal
                key={project.title.en}
                delay={index * 80}
                className="h-full"
              >
                <article className="printCard group flex h-full flex-col rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-[0_20px_50px_-42px_rgba(68,40,22,0.5)] transition duration-300 hover:-translate-y-1 hover:border-clay-200 hover:shadow-[0_28px_60px_-36px_rgba(68,40,22,0.45)] sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso-500">
                      {project.category[lang]}
                    </p>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-clay-100 text-clay-700 transition-colors duration-300 group-hover:bg-clay-600 group-hover:text-ivory-50">
                      <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-espresso-950">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-clay-700"
                      >
                        {project.title[lang]}
                      </a>
                    ) : (
                      project.title[lang]
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-clay-700">
                    {project.period[lang]}
                  </p>

                  <p className="mt-4 text-[0.92rem] leading-7 text-espresso-600">
                    {project.description[lang]}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight.en}
                        className="flex gap-2.5 text-[0.88rem] leading-6 text-espresso-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay-500"
                        />
                        <span>{highlight[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <ul className="flex flex-wrap gap-2 border-t border-ivory-200 pt-5">
                      {project.tags.map((tag) => (
                        <li key={tag.en} className="chip">
                          {tag[lang]}
                        </li>
                      ))}
                    </ul>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-clay-700 transition-colors hover:text-clay-800"
                      >
                        {copy.projects.viewProject}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { ProjectsSection }
