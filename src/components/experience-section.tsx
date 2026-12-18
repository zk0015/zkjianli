import type { CSSProperties } from 'react'
import { GraduationCap, MapPin } from 'lucide-react'
import type { Locale } from '../data/resume'
import { education, experiences } from '../data/resume'
import { ui } from '../data/ui'

const accentColors = ['var(--lime)', 'var(--sky)', 'var(--orange)'] as const

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function styledTitle(text: string, needle: string) {
  const index = text.indexOf(needle)
  if (index < 0) return text
  return (
    <>
      {text.slice(0, index)}
      <span className="mark-hl">{needle}</span>
      {text.slice(index + needle.length)}
    </>
  )
}

function ExperienceSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.experience
  const labels = copy.experience
  const eyebrow =
    lang === 'zh' ? `${section.eyebrow} / EXPERIENCE` : 'EXPERIENCE'
  const needle = lang === 'zh' ? '教育' : 'Education'

  return (
    <>
      <div className="panel-head">
        <div className="panel-head-main">
          <div className="panel-eyebrow">
            <span className="eyebrow-tag">{eyebrow}</span>
            <span className="eyebrow-line" aria-hidden="true" />
            <span className="eyebrow-star" aria-hidden="true">
              ✦
            </span>
          </div>
          <h2 className="panel-title">{styledTitle(section.title, needle)}</h2>
          <p className="panel-desc">{section.description}</p>
        </div>
        <div className="panel-sticker sticker-orange" aria-hidden="true">
          <span className="hand">{labels.stickerLine1}</span>
          <span>{labels.stickerLine2}</span>
        </div>
      </div>

      <div className="exp-stack">
        {experiences.map((job, index) => (
          <article
            key={job.company.en}
            className="exp-card"
            style={
              {
                '--accent': accentColors[index % accentColors.length],
              } as CSSProperties
            }
          >
            <div className="exp-side">
              <span className="exp-no" aria-hidden="true">
                {pad2(index + 1)}
              </span>
              <span className="exp-period">{job.period[lang]}</span>
              <span className="exp-loc">
                <MapPin className="icon" />
                {job.location[lang]}
              </span>
              <span className="exp-side-star" aria-hidden="true">
                ✦
              </span>
            </div>
            <div className="exp-main">
              <div className="exp-role-row">
                <span className="exp-role-tag">{job.role[lang]}</span>
              </div>
              <h3 className="exp-company">{job.company[lang]}</h3>
              <p className="exp-summary">{job.summary[lang]}</p>
              <ul className="exp-points">
                {job.highlights.map((highlight) => (
                  <li key={highlight.en}>{highlight[lang]}</li>
                ))}
              </ul>
              <div className="chip-row">
                {job.tags.map((tag) => (
                  <span key={tag.en} className="sticker-chip">
                    {tag[lang]}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="edu-wrap">
        {education.map((item) => (
          <div key={item.school.en} className="edu-card">
            <span className="edu-icon" aria-hidden="true">
              <GraduationCap className="icon" />
            </span>
            <div className="edu-main">
              <div className="edu-kicker">
                {lang === 'zh'
                  ? labels.educationKickerZh
                  : labels.educationKickerEn}
              </div>
              <div className="edu-school">{item.school[lang]}</div>
              <div className="edu-meta">
                {item.degree[lang]}
                {item.detail[lang] ? ` · ${item.detail[lang]}` : ''}
              </div>
            </div>
            <span className="edu-period">{item.period[lang]}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export { ExperienceSection }
