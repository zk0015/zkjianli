import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { NotFound } from './components/not-found'

// 路由的 basepath 与 vite.config.ts 中的 base 保持一致
const basePath = '/zkjianli/'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    basepath: basePath,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: NotFound,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
