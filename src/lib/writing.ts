import { marked } from 'marked'
import { parse as parseYaml } from 'yaml'

export type WritingCategory = 'ai' | 'frontend' | 'craft'
export type WritingCover = 'lime' | 'sky' | 'lilac' | 'orange'

export interface WritingFrontmatter {
  title: string
  slug: string
  date: string
  summary: string
  category: WritingCategory
  tags: string[]
  cover: WritingCover
  featured: boolean
  draft: boolean
}

export interface WritingPost extends WritingFrontmatter {
  readingTime: number
  html: string
}

const categoryValues: WritingCategory[] = ['ai', 'frontend', 'craft']
const coverValues: WritingCover[] = ['lime', 'sky', 'lilac', 'orange']

const rawModules = import.meta.glob<string>('../content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function toText(value: unknown, fallback = ''): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number') return String(value)
  return fallback
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  const text = toText(value)
  const match = text.match(/^\d{4}-\d{2}-\d{2}/)
  return match ? match[0] : text
}

function estimateReadingTime(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_\-~|]/g, ' ')

  const cjkChars = (plain.match(/[\u3400-\u9fff]/g) ?? []).length
  const latinWords = (plain.replace(/[\u3400-\u9fff]/g, ' ').match(/\b[\w'-]+\b/g) ?? [])
    .length
  const minutes = cjkChars / 400 + latinWords / 220
  return Math.max(1, Math.ceil(minutes))
}

function parseMarkdownFile(raw: string, fileName: string): WritingPost | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) {
    throw new Error(`Writing markdown file is missing frontmatter: ${fileName}`)
  }

  const data = parseYaml(match[1]) as Record<string, unknown> | null
  const body = match[2].trim()
  if (!data || typeof data !== 'object') {
    throw new Error(`Writing markdown frontmatter is invalid: ${fileName}`)
  }

  const draft = data.draft === true
  const title = toText(data.title)
  const fallbackSlug = fileName.replace(/\.md$/i, '').replace(/^_/, '')
  const slug = toText(data.slug, fallbackSlug) || fallbackSlug

  if (!title && !draft) {
    throw new Error(`Writing post is missing a title: ${fileName}`)
  }

  const category = categoryValues.includes(data.category as WritingCategory)
    ? (data.category as WritingCategory)
    : 'ai'
  const cover = coverValues.includes(data.cover as WritingCover)
    ? (data.cover as WritingCover)
    : 'lime'
  const tags = Array.isArray(data.tags)
    ? data.tags.map((tag) => toText(tag)).filter(Boolean)
    : []
  const readingTimeValue = Number(data.readingTime)
  const readingTime =
    Number.isFinite(readingTimeValue) && readingTimeValue > 0
      ? Math.ceil(readingTimeValue)
      : estimateReadingTime(body)

  const post: WritingPost = {
    title: title || slug,
    slug,
    date: normalizeDate(data.date),
    summary: toText(data.summary),
    category,
    tags,
    cover,
    featured: data.featured === true,
    draft,
    readingTime,
    html: String(marked.parse(body, { gfm: true, breaks: false })),
  }

  return draft ? null : post
}

function buildWritingPosts(): WritingPost[] {
  const posts: WritingPost[] = []
  const seenSlugs = new Set<string>()

  Object.entries(rawModules).forEach(([path, raw]) => {
    const fileName = path.split('/').pop() ?? path
    const post = parseMarkdownFile(raw, fileName)
    if (!post) return
    if (seenSlugs.has(post.slug)) {
      throw new Error(`Duplicate writing slug "${post.slug}" in ${fileName}`)
    }
    seenSlugs.add(post.slug)
    posts.push(post)
  })

  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

/** 所有已发布（draft !== true）的文章，按日期倒序 */
export const writingPosts: WritingPost[] = buildWritingPosts()

export function getWritingPost(slug: string): WritingPost | undefined {
  return writingPosts.find((post) => post.slug === slug)
}

export function formatPostDate(date: string): string {
  return date.replace(/-/g, '.')
}

export function formatReadingTime(minutes: number, lang: 'zh' | 'en'): string {
  return lang === 'zh' ? `${minutes} 分钟阅读` : `${minutes} min read`
}
