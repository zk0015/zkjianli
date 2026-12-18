import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Locale, ProjectItem } from '../data/resume'
import { ui } from '../data/ui'

interface ProjectDialogProps {
  lang: Locale
  project: ProjectItem | null
  projectIndex: number
  onClose: () => void
}

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function ProjectDialog({
  lang,
  project,
  projectIndex,
  onClose,
}: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const copy = ui[lang]
  const ov = copy.overview

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  function close() {
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      id="projectDialog"
      className="modal project-dialog"
      aria-labelledby="projectDialogTitle"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      {project ? (
        <>
          <div className="modal-head">
            <span className="modal-head-index" aria-hidden="true">
              {pad2(projectIndex + 1)}
            </span>
            <span className="modal-head-title">
              {ov.projectDetailTitle} / {project.category[lang]}
            </span>
            <button
              type="button"
              className="modal-close"
              onClick={close}
              aria-label={ov.close}
            >
              <X className="icon" />
            </button>
          </div>
          <div className="modal-body">
            <div className="chip-row">
              <span className="tag tag-black">{project.category[lang]}</span>
              <span className="tag tag-lime">{project.period[lang]}</span>
            </div>
            <h3 className="modal-title" id="projectDialogTitle">
              {project.title[lang]}
            </h3>
            <p className="modal-desc">{project.description[lang]}</p>
            <h4 className="modal-subtitle">{copy.projects.highlightsLabel}</h4>
            <ul className="modal-points">
              {project.highlights.map((highlight) => (
                <li key={highlight.en}>{highlight[lang]}</li>
              ))}
            </ul>
            <div className="chip-row">
              {project.tags.map((tag) => (
                <span key={tag.en} className="sticker-chip">
                  {tag[lang]}
                </span>
              ))}
            </div>
            <div className="modal-foot">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  {ov.projectOpenLink}
                  <ArrowUpRight className="icon icon-arrow-up" />
                </a>
              ) : (
                <span className="modal-note">{ov.projectNote}</span>
              )}
              <button
                type="button"
                className="btn btn-black btn-sm"
                onClick={close}
              >
                {ov.close}
                <X className="icon" />
              </button>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  )
}

export { ProjectDialog }
