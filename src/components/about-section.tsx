import { about } from '../data/resume'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

function AboutSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.about

  return (
    <section id="about" className="pt-10 pb-20 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <Reveal delay={80}>
            <div>
              <span
                aria-hidden="true"
                className="block h-1 w-14 rounded-full bg-clay-500"
              />
              <div className="mt-6 space-y-5">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph.en}
                    className={
                      index === 0
                        ? 'text-lg leading-9 text-espresso-800'
                        : 'text-base leading-8 text-espresso-600'
                    }
                  >
                    {paragraph[lang]}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <aside className="rounded-3xl border border-ivory-300 bg-ivory-50/85 p-6 shadow-[0_20px_50px_-38px_rgba(68,40,22,0.45)] sm:p-7">
              <h3 className="flex items-center gap-2.5 font-serif text-lg font-semibold text-espresso-950">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-clay-500"
                />
                {copy.about.factsTitle}
              </h3>
              <dl className="mt-4">
                {about.facts.map((fact, index) => (
                  <div
                    key={fact.label.en}
                    className={`grid gap-1 py-3.5 ${
                      index > 0 ? 'border-t border-ivory-200' : ''
                    }`}
                  >
                    <dt className="text-xs font-medium uppercase tracking-[0.16em] text-espresso-500">
                      {fact.label[lang]}
                    </dt>
                    <dd className="text-sm leading-6 text-espresso-800">
                      {fact.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export { AboutSection }
