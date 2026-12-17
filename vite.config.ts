import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages 项目站点部署在 /zkjianli/ 子路径下，本地开发地址为 http://localhost:3000/zkjianli/
const basePath = '/zkjianli/'

const config = defineConfig({
  base: basePath,
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      // GitHub Pages 只能托管静态文件：构建时把中英文页面预渲染为独立 HTML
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
      ],
    }),
    viteReact(),
  ],
})

export default config
