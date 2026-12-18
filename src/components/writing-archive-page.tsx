import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowUp } from 'lucide-react'
import { siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import { formatPostDate, formatReadingTime, writingPosts } from '../lib/writing'
import type { WritingCategory } from '../lib/writing'
import { WritingLayout } from './writing-layout'

type FilterValue = 'all' | WritingCategory

const categoryOrder: WritingCategory[] = ['ai', 'frontend', 'craft']

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function WritingArchivePage() {
  const copy = ui.zh
  const writing = copy.writing
  const [filter, setFilter] = useState<FilterValue>('all')

  const counts = {
    all: writingPosts.length,
    ai: writingPosts.filter((post) => post.category === 'ai').length,
    frontend: writingPosts.filter((post) => post.category === 'frontend').length,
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

  return (
    <WritingLayout currentPath="/writing/">
      <div className="panel-wrap writing-archive-wrap">
        <div className="panel-head">
          <div className="panel-head-main">
            <div className="panel-eyebrow">
              <span className="eyebrow-tag">{writing.archiveEyebrow}</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span className="eyebrow-star" aria-hidden="true">
                ✦
              </span>
            </div>
            <h1 className="panel-title">
              <span className="mark-hl">全部</span>文章
            </h1>
            <p className="panel-desc">{writing.archiveIntro}</p>
          </div>
          <div className="panel-sticker sticker-lilac" aria-hidden="true">
            <span className="hand">{writing.archiveStickerLine1}</span>
            <span>{writing.archiveStickerLine2}</span>
          </div>
        </div>

        {writingPosts.length > 0 ? (
          <>
            <div
              className="writing-filters"
              role="group"
              aria-label={writing.archiveFilterLabel}
            >
              {availableFilters.map((key) => {
                const label =
                  key === 'all' ? writing.allFilter : writing.categories[key]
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

            <div className="writing-list archive-list" key={activeFilter}>
              {filteredPosts.map((post) => {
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
                        <span>{formatReadingTime(post.readingTime, 'zh')}</span>
                        <span className="post-lang">{writing.chineseBadge}</span>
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
            <p>{writing.archiveEmpty}</p>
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
            <Link to="/" className="btn btn-black btn-sm">
              {writing.backHome}
              <ArrowUp className="icon" />
            </Link>
          </div>
        )}

        <div className="writing-archive-foot">
          <Link to="/" className="link-arrow">
            <ArrowLeft className="icon" />
            {writing.backHome}
          </Link>
          <a
            href={`${siteConfig.basePath}#about`}
            className="link-arrow"
          >
            {copy.nav.about}
            <ArrowRight className="icon icon-arrow-right" />
          </a>
        </div>
      </div>
    </WritingLayout>
  )
}

export { WritingArchivePage }
