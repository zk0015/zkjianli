import { Code2, Languages, PenTool, Wrench } from 'lucide-react'
import type { Locale, SkillGroup } from '../data/resume'
import { skillGroups } from '../data/resume'
import { ui } from '../data/ui'

const skillIcons: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  wrench: Wrench,
  pen: PenTool,
  languages: Languages,
}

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

function SkillsSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.skills
  const labels = copy.skills
  const eyebrow = lang === 'zh' ? `${section.eyebrow} / SKILLS & TOOLS` : 'SKILLS & TOOLS'
  const needle = lang === 'zh' ? '技能' : 'Skills'
  const unit = lang === 'zh' ? labels.itemsUnit : labels.itemsUnitEn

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
        <div className="panel-sticker sticker-lilac" aria-hidden="true">
          <span className="hand">{labels.stickerLine1}</span>
          <span>{labels.stickerLine2}</span>
        </div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = skillIcons[group.icon]
          return (
            <article
              key={group.title.en}
              className="skill-card"
              data-num={pad2(index + 1)}
            >
              <div className="skill-card-head">
                <span className="skill-icon" aria-hidden="true">
                  <Icon className="icon" />
                </span>
                <div className="skill-title-wrap">
                  <h3 className="skill-title">{group.title[lang]}</h3>
                  <span className="skill-meta">
                    {pad2(index + 1)} / {pad2(group.items.length)} {unit}
                  </span>
                </div>
              </div>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item.en} className="sticker-chip">
                    {item[lang]}
                  </span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

export { SkillsSection }
