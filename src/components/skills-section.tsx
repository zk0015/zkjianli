import { Code2, Languages, PenTool, Wrench } from 'lucide-react'
import { skillGroups } from '../data/resume'
import type { Locale, SkillGroup } from '../data/resume'
import { ui } from '../data/ui'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const skillIcons: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  wrench: Wrench,
  pen: PenTool,
  languages: Languages,
}

function SkillsSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.skills

  return (
    <section
      id="skills"
      className="border-y border-ivory-300/70 bg-ivory-50/60 pt-10 pb-20 sm:pt-12 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon]
            return (
              <Reveal
                key={group.title.en}
                delay={index * 70}
                className="h-full"
              >
                <article className="printCard flex h-full flex-col rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-[0_20px_50px_-42px_rgba(68,40,22,0.5)]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-clay-100 text-clay-700">
                      <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-espresso-950">
                      {group.title[lang]}
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item.en} className="chip">
                        {item[lang]}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { SkillsSection }
