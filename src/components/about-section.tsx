import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  NotebookText,
} from 'lucide-react'
import type { Locale } from '../data/resume'
import { about, channels, profile } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied } from '../lib/email'
import {
  formatPostDate,
  formatReadingTime,
  writingPosts,
} from '../lib/writing'
import type { WritingCategory, WritingPost } from '../lib/writing'
import { GithubIcon } from './github-icon'

type FilterValue = 'all' | WritingCategory

const categoryOrder: WritingCategory[] = ['ai', 'frontend', 'craft']

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function styledTitle(text: string, needle: string): ReactNode {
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

function AboutSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const section = copy.sections.about
  const writing = copy.writing
  const ov = copy.overview
  const [filter, setFilter] = useState<FilterValue>('all')

  const hasPosts = writingPosts.length > 0
  const counts = {
    all: writingPosts.length,
    ai: writingPosts.filter((post) => post.category === 'ai').length,
    frontend: writingPosts.filter((post) => post.category === 'frontend')
      .length,
    craft: writingPosts.filter((post) => post.category === 'craft').length,
  }
  const availableFilters: FilterValue[] = [
    'all',
    ...categoryOrder.filter((category) => counts[category] > 0),
  ]
  const activeFilter = availableFilters.includes(filter) ? filter : 'all'
  const filteredPosts =
    activeFilter === 'all'
      ? writingPosts
      : writingPosts.filter((post) => post.category === activeFilter)
  const featured: WritingPost | null =
    filteredPosts.find((post) => post.featured) ?? filteredPosts.at(0) ?? null
  const rest = featured
    ? filteredPosts.filter((post) => post !== featured)
    : []
  const featuredIndex = featured ? writingPosts.indexOf(featured) : 0

  const eyebrow =
    lang === 'zh'
      ? `${section.eyebrow} / ${copy.about.eyebrowEn}`
      : copy.about.eyebrowEn
  const needle = lang === 'zh' ? '产品思维' : 'product mindset'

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
          <p className="panel-desc about-bio">{profile.shortBio[lang]}</p>
        </div>
        <div className="panel-sticker sticker-lime" aria-hidden="true">
          <span className="hand">{copy.about.stickerLine1}</span>
          <span>{copy.about.stickerLine2}</span>
        </div>
      </div>

      <div className="about-grid-writing">
        <section className="writing-main" aria-labelledby="writingTitle">
          <div className="writing-head">
            <div className="writing-head-main">
              <h3 className="writing-title" id="writingTitle">
                {writing.sectionTitle}
                {lang === 'zh' ? <span>NOTES ON AI</span> : null}
              </h3>
              <p className="writing-sub">{writing.sectionSub}</p>
            </div>
          </div>

          {hasPosts ? (
            <>
              <div
                className="writing-filters"
                role="group"
                aria-label={writing.filterLabel}
              >
                {availableFilters.map((key) => {
                  const label =
                    key === 'all'
                      ? writing.allFilter
                      : writing.categories[key]
                  const isActive = activeFilter === key
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`filter-chip${isActive ? ' active' : ''}`}
                      onClick={() => setFilter(key)}
                      aria-pressed={isActive}
                    >
                      {label}
                      <span className="filter-count">{counts[key]}</span>
                    </button>
                  )
                })}
              </div>

              <div className="writing-list" key={activeFilter}>
                {featured ? (
                  <article className="post-featured">
                    <Link
                      to="/writing/$slug"
                      params={{ slug: featured.slug }}
                      className="post-featured-inner"
                      aria-label={`${writing.readArticle}: ${featured.title}`}
                    >
                      <span
                        className={`post-featured-cover post-cover-${featured.cover}`}
                      >
                        <span className="pfc-kicker">
                          {pad2(featuredIndex + 1)} /{' '}
                          {writing.categories[featured.category]}
                        </span>
                        <span className="pfc-mark" aria-hidden="true">
                          “
                        </span>
                        <span className="pfc-tags" aria-hidden="true">
                          {featured.tags.map((tag, tagIndex) => (
                            <span
                              key={tag}
                              className={`pfc-tag pfc-tag-${tagIndex % 3}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </span>
                      </span>
                      <span className="post-featured-body">
                        <span className="post-meta-row">
                          <span className="tag tag-lime">
                            {writing.categories[featured.category]}
                          </span>
                          <span className="post-meta-text">
                            {formatPostDate(featured.date)} ·{' '}
                            {formatReadingTime(featured.readingTime, lang)}
                            {lang === 'en' ? ` · ${writing.chineseBadge}` : ''}
                          </span>
                        </span>
                        <span className="post-featured-title" lang="zh-CN">
                          {featured.title}
                        </span>
                        <span className="post-featured-summary" lang="zh-CN">
                          {featured.summary}
                        </span>
                        <span className="post-read-more">
                          {writing.readArticle}
                          <ArrowUpRight className="icon icon-arrow-up" />
                        </span>
                      </span>
                    </Link>
                  </article>
                ) : null}

                {rest.map((post) => {
                  const postIndex = writingPosts.indexOf(post)
                  return (
                    <Link
                      key={post.slug}
                      to="/writing/$slug"
                      params={{ slug: post.slug }}
                      className="post-row"
                      aria-label={`${writing.readArticle}: ${post.title}`}
                    >
                      <span
                        className={`post-row-thumb post-cover-${post.cover}`}
                        aria-hidden="true"
                      >
                        <span className="post-row-num">
                          {pad2(postIndex + 1)}
                        </span>
                      </span>
                      <span className="post-row-main">
                        <span className="post-row-meta">
                          <span>{writing.categories[post.category]}</span>
                          <span className="meta-dot" aria-hidden="true">
                            ·
                          </span>
                          <span>{formatPostDate(post.date)}</span>
                          <span className="meta-dot" aria-hidden="true">
                            ·
                          </span>
                          <span>{formatReadingTime(post.readingTime, lang)}</span>
                          {lang === 'en' ? (
                            <span className="post-lang">
                              {writing.chineseBadge}
                            </span>
                          ) : null}
                          {post.featured ? (
                            <span className="post-pin">{writing.pinned}</span>
                          ) : null}
                        </span>
                        <span className="post-row-title" lang="zh-CN">
                          {post.title}
                        </span>
                        <span className="post-row-summary" lang="zh-CN">
                          {post.summary}
                        </span>
                      </span>
                      <span className="post-row-arrow" aria-hidden="true">
                        <ArrowUpRight className="icon icon-arrow-up" />
                      </span>
                    </Link>
                  )
                })}
              </div>

              <div className="writing-foot">
                <Link to="/writing" className="btn btn-black">
                  <NotebookText className="icon" />
                  {writing.allArticles} ({writingPosts.length})
                  <ArrowUpRight className="icon icon-arrow-up" />
                </Link>
                <span className="writing-foot-note">{writing.footNote}</span>
              </div>
            </>
          ) : (
            <div className="writing-empty">
              <span className="writing-empty-mark" aria-hidden="true">
                ✦
              </span>
              <span className="writing-empty-hand hand" aria-hidden="true">
                {writing.emptyHand}
              </span>
              <h4>{writing.emptyTitle}</h4>
              <p>{writing.emptyText}</p>
              <div className="writing-empty-topics">
                <span className="writing-empty-label">
                  {writing.emptyTopicsLabel}
                </span>
                <div className="chip-row">
                  {categoryOrder.map((category) => (
                    <span key={category} className="sticker-chip">
                      {writing.categories[category]}
                    </span>
                  ))}
                </div>
              </div>
              <Link to="/writing" className="btn btn-outline btn-sm">
                {writing.archiveTitle}
                <ArrowRight className="icon icon-arrow-right" />
              </Link>
            </div>
          )}
        </section>

        <aside className="author-side">
          <div className="author-card">
            <div className="author-top">
              <div className="author-avatar" aria-hidden="true">
                {profile.initials}
                <span className="author-badge">✦</span>
              </div>
              <div className="author-info">
                <h3>{profile.name[lang]}</h3>
                <span>{ov.aboutRole}</span>
              </div>
            </div>
            <div className="author-tags">
              <span className="author-tag">
                <MapPin className="icon" />
                {profile.location[lang]}
              </span>
              <span className="author-tag">
                <span className="pulse-dot" aria-hidden="true" />
                {profile.availability[lang]}
              </span>
            </div>
            <div className="author-foot">
              <div className="author-socials">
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
              <span className="hand author-sign" aria-hidden="true">
                Zhang Kun
              </span>
            </div>
          </div>

          <div className="facts-card">
            <div className="facts-head">
              <span>
                {copy.about.factsTitle}
                {lang === 'zh' ? ' / QUICK FACTS' : ''}
              </span>
              <span aria-hidden="true">✦</span>
            </div>
            <div className="facts-grid">
              {about.facts.map((fact) => (
                <div key={fact.label.en} className="fact">
                  <dt>{fact.label[lang]}</dt>
                  <dd>{fact.value[lang]}</dd>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

export { AboutSection }
