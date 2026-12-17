import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { education, experiences } from '../data/resume'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

function ExperienceSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.experience
  const labels = copy.experience

  return (
    <section
      id="experience"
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

        <h3 className="mt-12 flex items-center gap-3 font-serif text-xl font-semibold text-espresso-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay-100 text-clay-700">
            <BriefcaseBusiness aria-hidden="true" className="h-4 w-4" />
          </span>
          {labels.workTitle}
        </h3>

        <ol className="mt-7 space-y-6">
          {experiences.map((job, index) => (
            <li
              key={job.company.en}
              className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6"
            >
              <div className="flex flex-col items-center pt-7">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border-2 border-clay-600 bg-ivory-50 ring-4 ring-clay-100"
                />
                {index < experiences.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="mt-2 w-px flex-1 bg-ivory-300"
                  />
                ) : null}
              </div>

              <Reveal delay={index * 70} className="pb-1">
                <article className="printCard rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-[0_20px_50px_-40px_rgba(68,40,22,0.5)] sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="font-serif text-xl font-semibold text-espresso-950">
                      {job.role[lang]}
                    </h4>
                    <span className="text-sm font-medium text-clay-700">
                      {job.period[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-espresso-600">
                    {job.company[lang]}
                    <span aria-hidden="true" className="mx-2 text-ivory-300">
                      /
                    </span>
                    {job.location[lang]}
                  </p>
                  <p className="mt-4 text-[0.95rem] leading-7 text-espresso-600">
                    {job.summary[lang]}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {job.highlights.map((highlight) => (
                      <li
                        key={highlight.en}
                        className="flex gap-3 text-[0.95rem] leading-7 text-espresso-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay-500"
                        />
                        <span>{highlight[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <li key={tag.en} className="chip">
                        {tag[lang]}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <h3 className="mt-14 flex items-center gap-3 font-serif text-xl font-semibold text-espresso-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay-100 text-clay-700">
            <GraduationCap aria-hidden="true" className="h-4 w-4" />
          </span>
          {labels.educationTitle}
        </h3>

        <div className="mt-7 grid gap-5">
          {education.map((item, index) => (
            <Reveal key={item.school.en} delay={index * 70}>
              <article className="printCard flex flex-col gap-4 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-[0_20px_50px_-40px_rgba(68,40,22,0.5)] sm:flex-row sm:items-start sm:gap-5 sm:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ivory-200 text-clay-700">
                  <GraduationCap aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="font-serif text-lg font-semibold text-espresso-950">
                      {item.school[lang]}
                    </h4>
                    <span className="text-sm font-medium text-clay-700">
                      {item.period[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-espresso-700">
                    {item.degree[lang]}
                  </p>
                  {item.detail[lang] ? (
                    <p className="mt-3 text-[0.95rem] leading-7 text-espresso-600">
                      {item.detail[lang]}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export { ExperienceSection }
