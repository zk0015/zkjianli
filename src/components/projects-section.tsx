import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '../data/resume'
import { projects } from '../data/resume'
import { ui } from '../data/ui'
import { projectCoverSvgs } from './project-covers'

interface ProjectsSectionProps {
  lang: Locale
  onOpenProject: (index: number) => void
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

function ProjectsSection({ lang, onOpenProject }: ProjectsSectionProps) {
  const copy = ui[lang]
  const section = copy.sections.projects
  const labels = copy.projects
  const eyebrow =
    lang === 'zh' ? `${section.eyebrow} / SELECTED WORK` : 'SELECTED WORK'
  const needle = lang === 'zh' ? '精选' : 'Selected'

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
        <div className="panel-sticker sticker-sky" aria-hidden="true">
          <span className="hand">{labels.stickerLine1}</span>
          <span>{labels.stickerLine2}</span>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.title.en} className="project-card">
            <div className="project-cover">
              <span
                aria-hidden="true"
                dangerouslySetInnerHTML={{
                  __html: projectCoverSvgs[index % projectCoverSvgs.length],
                }}
              />
              <span className="project-cat">{project.category[lang]}</span>
              <span className="project-period">{project.period[lang]}</span>
            </div>
            <div className="project-body">
              <h3 className="project-title">{project.title[lang]}</h3>
              <p className="project-desc">{project.description[lang]}</p>
              <div className="chip-row">
                {project.tags.map((tag) => (
                  <span key={tag.en} className="sticker-chip">
                    {tag[lang]}
                  </span>
                ))}
              </div>
              <ul className="project-highlights-print">
                {project.highlights.map((highlight) => (
                  <li key={highlight.en}>{highlight[lang]}</li>
                ))}
              </ul>
              <div className="project-foot">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onOpenProject(index)}
                >
                  {copy.overview.projectDetail}
                  <ArrowUpRight className="icon icon-arrow-up" />
                </button>
                <span className="project-num" aria-hidden="true">
                  {pad2(index + 1)}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export { ProjectsSection }
