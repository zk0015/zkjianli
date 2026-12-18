import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { profile, siteConfig } from '../data/resume'
import { ui } from '../data/ui'
import {
  formatPostDate,
  formatReadingTime,
  writingPosts,
} from '../lib/writing'
import type { WritingPost } from '../lib/writing'
import { WritingLayout } from './writing-layout'

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const next =
        max > 4 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 100
      setProgress(next)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="page-progress no-print" aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
    </div>
  )
}

function WritingPostPage({ post }: { post: WritingPost }) {
  const copy = ui.zh
  const writing = copy.writing
  const postIndex = Math.max(0, writingPosts.indexOf(post))
  const categoryLabel = writing.categories[post.category]

  return (
    <WritingLayout currentPath={`/writing/${post.slug}/`}>
      <ReadingProgress />
      <div className="writing-post-wrap">
        <div className="post-topline">
          <Link to="/writing" className="link-arrow">
            <ArrowLeft className="icon" />
            {writing.backToArchive}
          </Link>
          <span className="post-topline-meta">
            {writing.chineseBadge} · {formatPostDate(post.date)}
          </span>
        </div>

        <article className="reader-card">
          <div className="reader-body">
            <div className="reader-kicker-row">
              <span className="tag tag-lime">{categoryLabel}</span>
              {post.tags.map((tag) => (
                <span key={tag} className="tag tag-outline">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="reader-title" id="postTitle" lang="zh-CN">
              {post.title}
            </h1>
            <p className="reader-summary" lang="zh-CN">
              {post.summary}
            </p>
            <div className="reader-meta">
              <span>
                {formatPostDate(post.date)} ·{' '}
                {formatReadingTime(post.readingTime, 'zh')}
              </span>
              <span aria-hidden="true">/</span>
              <span>
                {writing.writtenBy} · {profile.name.zh}
              </span>
            </div>

            <div
              className={`reader-cover post-cover-${post.cover}`}
              aria-hidden="true"
            >
              <span className="reader-cover-mark">“</span>
              <span className="reader-cover-label">
                NOTE {pad2(postIndex + 1)} / {categoryLabel}
              </span>
            </div>

            <div
              className="reader-prose article-prose"
              lang="zh-CN"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            <div className="reader-footer">
              <div className="reader-author">
                <span className="reader-author-avatar" aria-hidden="true">
                  {profile.initials}
                </span>
                <div>
                  <strong>{profile.name.zh}</strong>
                  <span>{writing.authorRole}</span>
                </div>
              </div>
              <div className="reader-footer-actions">
                <Link to="/writing" className="btn btn-paper btn-sm">
                  {writing.backToArchive}
                </Link>
                <Link to="/" className="btn btn-black btn-sm">
                  {writing.backHome}
                  <ArrowRight className="icon icon-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        <div className="writing-post-foot">
          <a
            href={`${siteConfig.basePath}#about`}
            className="link-arrow"
          >
            {copy.nav.about}
            <ArrowRight className="icon icon-arrow-right" />
          </a>
          <span className="writing-foot-note">{writing.languageNote}</span>
        </div>
      </div>
    </WritingLayout>
  )
}

export { WritingPostPage }
