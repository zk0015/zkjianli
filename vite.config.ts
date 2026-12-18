import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { parse as parseYaml } from 'yaml'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages 项目站点部署在 /zkjianli/ 子路径下，本地开发地址为 http://localhost:3000/zkjianli/
const basePath = '/zkjianli/'

const writingDir = fileURLToPath(
  new URL('./src/content/writing', import.meta.url),
)

/** 读取已发布（draft !== true）的 Markdown 文章 slug，用于逐篇预渲染 */
function getPublishedWritingSlugs(): string[] {
  if (!existsSync(writingDir)) return []
  const slugs: string[] = []

  for (const file of readdirSync(writingDir)) {
    if (!/\.md$/i.test(file) || file.startsWith('_')) continue
    const raw = readFileSync(join(writingDir, file), 'utf8')
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (!match) continue
    try {
      const data = parseYaml(match[1]) as Record<string, unknown> | null
      if (!data || typeof data !== 'object' || data.draft === true) continue
      const slug = String(data.slug || file.replace(/\.md$/i, '')).trim()
      if (slug) slugs.push(slug)
    } catch {
      // 无效 frontmatter 由构建时的内容层抛出更清晰的错误
    }
  }

  return Array.from(new Set(slugs))
}

const writingPostPages = getPublishedWritingSlugs().map((slug) => ({
  path: `/writing/${slug}`,
  prerender: { enabled: true, outputPath: `/writing/${slug}/index.html` },
}))

const config = defineConfig({
  base: basePath,
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      // GitHub Pages 只能托管静态文件：构建时把中英文页面与文章页预渲染为独立 HTML
      prerender: {
        enabled: true,
        crawlLinks: false,
        failOnError: true,
      },
      pages: [
        { path: '/', prerender: { enabled: true, outputPath: '/index.html' } },
        {
          path: '/en',
          prerender: { enabled: true, outputPath: '/en/index.html' },
        },
        {
          path: '/writing',
          prerender: { enabled: true, outputPath: '/writing/index.html' },
        },
        ...writingPostPages,
      ],
    }),
    viteReact(),
  ],
})

export default config
