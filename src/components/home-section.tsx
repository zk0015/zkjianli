import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  LayoutGrid,
  Mail,
  MapPin,
  NotebookText,
} from 'lucide-react'
import type { Locale } from '../data/resume'
import { channels, education, experiences, profile, projects, skillGroups } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied } from '../lib/email'
import type { ResumeTab } from '../lib/tabs'
import { formatPostDate, writingPosts } from '../lib/writing'
import { GithubIcon } from './github-icon'
import { projectCoverSvgs } from './project-covers'

interface HomeSectionProps {
  lang: Locale
  onSelectTab: (tab: ResumeTab) => void
}

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function HomeSection({ lang, onSelectTab }: HomeSectionProps) {
  const copy = ui[lang]
  const ov = copy.overview
  const writing = copy.writing
  const hasPosts = writingPosts.length > 0
  const [ovTab, setOvTab] = useState<'articles' | 'projects'>(
    hasPosts ? 'articles' : 'projects',
  )
  const activeArticles = hasPosts && ovTab !== 'projects'
  const subLabel = lang === 'zh' ? 'LATEST NOTES' : ''
  const subLabelProjects = lang === 'zh' ? 'SELECTED PROJECTS' : ''
  const featuredProjects = projects.slice(0, 2)
  const latestPosts = writingPosts.slice(0, 3)
  const exp = experiences[0]
  const edu = education[0]
  const toolbox = skillGroups[0]?.items.slice(0, 6) ?? []

  return (
    <div className="overview-grid">
      <article className="ov-col" data-ov-col="01" style={{ '--i': 0 } as CSSProperties}>
        <header className="ov-head">
          <span className="ov-index" aria-hidden="true">
            01
          </span>
          <h2 className="ov-title">
            {activeArticles ? ov.latestTitle : ov.featuredTitle}
            {activeArticles && subLabel ? (
              <span className="ov-title-en">{subLabel}</span>
            ) : null}
            {!activeArticles && subLabelProjects ? (
              <span className="ov-title-en">{subLabelProjects}</span>
            ) : null}
          </h2>
          <button
            type="button"
            className="ov-more"
            onClick={() => onSelectTab(activeArticles ? 'about' : 'projects')}
          >
            {activeArticles ? ov.allArticles : ov.allProjects}
            <ArrowRight className="icon icon-arrow-right" />
          </button>
        </header>

        <div className="ov-body">
          {hasPosts ? (
            <div
              className="ov-subtabs"
              role="group"
              aria-label={ov.switchLabel}
            >
              <button
                type="button"
                className={`ov-subtab${activeArticles ? ' active' : ''}`}
                onClick={() => setOvTab('articles')}
                aria-pressed={activeArticles}
              >
                <NotebookText className="icon" />
                {ov.tabArticles}
              </button>
              <button
                type="button"
                className={`ov-subtab${!activeArticles ? ' active' : ''}`}
                onClick={() => setOvTab('projects')}
                aria-pressed={!activeArticles}
              >
                <LayoutGrid className="icon" />
                {ov.tabProjects}
              </button>
            </div>
          ) : null}

          <div className="ov-pane">
            {activeArticles ? (
              <>
                <div className="ov-posts">
                  {latestPosts.map((post, index) => (
                  <Link
                    key={post.slug}
                    to="/writing/$slug"
                    params={{ slug: post.slug }}
                    className="ov-post"
                    aria-label={`${writing.readArticle}: ${post.title}`}
                  >
                    <span
                      className={`post-thumb post-cover-${post.cover}`}
                      aria-hidden="true"
                    >
                      <span className="post-thumb-mark">“</span>
                      <span className="post-thumb-idx">{pad2(index + 1)}</span>
                    </span>
                    <span className="ov-post-main">
                      <span className="ov-post-meta">
                        {writing.categories[post.category]}{' '}
                        <span aria-hidden="true">·</span>{' '}
                        {formatPostDate(post.date)}
                        {lang === 'en' ? (
                          <span className="post-lang">{writing.chineseBadge}</span>
                        ) : null}
                        {post.featured ? (
                          <span className="post-pin">{writing.pinned}</span>
                        ) : null}
                      </span>
                      <span className="ov-post-title" lang="zh-CN">
                        {post.title}
                      </span>
                      <span className="ov-post-read">
                        {writing.readArticle}
                        <ArrowUpRight className="icon icon-arrow-up" />
                      </span>
                    </span>
                    </Link>
                  ))}
                </div>
                <div className="ov-posts-note">
                  <NotebookText className="icon" />
                  <span>
                    {writingPosts.length} {lang === 'zh' ? '篇文章' : 'articles'} ·{' '}
                    {writing.footNote}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="ov-projects">
                  {featuredProjects.map((project, index) => (
                    <button
                      key={project.title.en}
                      type="button"
                      className="mini-project"
                      onClick={() => onSelectTab('projects')}
                      aria-label={`${project.title[lang]} — ${ov.viewProject}`}
                    >
                      <span className="mini-cover">
                        <span
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{
                            __html: projectCoverSvgs[index % projectCoverSvgs.length],
                          }}
                        />
                        <span className="mini-cat">{project.category[lang]}</span>
                      </span>
                      <span className="mini-title">{project.title[lang]}</span>
                      <span className="mini-desc">{project.description[lang]}</span>
                      <span className="mini-link">
                        {ov.viewProject}
                        <ArrowRight className="icon icon-arrow-right" />
                      </span>
                    </button>
                  ))}
                </div>

                <div className="ov-toolbox">
                  <div className="ov-toolbox-head">
                    <span className="ov-toolbox-title">
                      {ov.toolboxTitle}
                      <span>{ov.toolboxEn}</span>
                    </span>
                    <button
                      type="button"
                      className="ov-more ov-more-inline"
                      onClick={() => onSelectTab('skills')}
                    >
                      {ov.allSkills}
                      <ArrowRight className="icon icon-arrow-right" />
                    </button>
                  </div>
                  <div className="ov-tools">
                    {toolbox.map((item, index) => (
                      <span
                        key={item.en}
                        className={`tool-chip tool-${index % 3}`}
                      >
                        {item[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </article>

      <article className="ov-col" style={{ '--i': 1 } as CSSProperties}>
        <header className="ov-head">
          <span className="ov-index" aria-hidden="true">
            02
          </span>
          <h2 className="ov-title">
            {ov.experienceTitle}
            {lang === 'zh' ? (
              <span className="ov-title-en">EXPERIENCE</span>
            ) : null}
          </h2>
          <button
            type="button"
            className="ov-more"
            onClick={() => onSelectTab('experience')}
          >
            {ov.allExperience}
            <ArrowRight className="icon icon-arrow-right" />
          </button>
        </header>
        <div className="ov-body">
          <div className="ov-exp">
            <div className="ov-exp-top">
              <span className="tag tag-black">{exp.period[lang]}</span>
              <span className="ov-loc">
                <MapPin className="icon" />
                {exp.location[lang]}
              </span>
            </div>
            <h3 className="ov-company">{exp.company[lang]}</h3>
            <div className="chip-row">
              <span className="sticker-chip">{exp.role[lang]}</span>
            </div>
            <p className="ov-exp-summary">{exp.summary[lang]}</p>
            <ul className="ov-points">
              {exp.highlights.slice(0, 2).map((highlight) => (
                <li key={highlight.en}>{highlight[lang]}</li>
              ))}
            </ul>
            <div className="chip-row">
              {exp.tags.slice(0, 4).map((tag) => (
                <span key={tag.en} className="sticker-chip">
                  {tag[lang]}
                </span>
              ))}
            </div>
          </div>
          <div className="ov-edu">
            <span className="edu-icon" aria-hidden="true">
              <GraduationCap className="icon" />
            </span>
            <div>
              <strong>{edu.school[lang]}</strong>
              <span>
                {edu.degree[lang]} · {edu.period[lang]}
              </span>
            </div>
          </div>
        </div>
      </article>

      <article
        className="ov-col ov-col-about"
        style={{ '--i': 2 } as CSSProperties}
      >
        <header className="ov-head">
          <span className="ov-index" aria-hidden="true">
            03
          </span>
          <h2 className="ov-title">
            {ov.aboutTitle}
            {lang === 'zh' ? (
              <span className="ov-title-en">A LITTLE ABOUT ME</span>
            ) : null}
          </h2>
        </header>
        <div className="ov-body ov-about-body">
          <div className="ov-avatar-wrap">
            <div className="ov-avatar" aria-hidden="true">
              {profile.initials}
            </div>
            <span className="ov-avatar-badge" aria-hidden="true">
              ✦
            </span>
          </div>
          <div className="ov-about-name">
            <h3>{profile.name[lang]}</h3>
            <span>{ov.aboutRole}</span>
          </div>
          <p className="ov-about-text">{profile.shortBio[lang]}</p>
          <div className="ov-socials">
            <a
              className="social-btn"
              href={channels.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`GitHub · ${channels.githubLabel}`}
            >
              <GithubIcon className="social-svg" />
            </a>
            <button
              type="button"
              className="social-btn"
              onClick={() => void announceEmailCopied(channels.email)}
              aria-label={copy.contact.emailLabel}
              title={copy.contact.emailLabel}
            >
              <Mail className="icon" />
            </button>
          </div>
          <div className="ov-banner">
            <span className="hand" aria-hidden="true">
              {ov.bannerHand}
            </span>
            <span>{ov.bannerText}</span>
          </div>
          <button
            type="button"
            className="ov-more ov-more-bottom"
            onClick={() => onSelectTab('about')}
          >
            {ov.readWriting}
            <ArrowRight className="icon icon-arrow-right" />
          </button>
        </div>
      </article>
    </div>
  )
}

export { HomeSection }
