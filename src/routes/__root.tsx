import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import '@fontsource-variable/noto-sans-sc'
import '@fontsource-variable/noto-serif-sc'
import appCss from '../styles.css?url'
import { NotFound } from '../components/not-found'
import { siteConfig } from '../data/resume'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: `${siteConfig.basePath}favicon.svg`,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  // 路由的 pathname 不含 basepath，因此这里能直接判断当前语言
  const htmlLang =
    pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh-CN'

  return (
    <html lang={htmlLang}>
      <head>
        <HeadContent />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.resumeTabPanel[data-active="false"]{display:block!important}[data-resume-tabs]{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        {import.meta.env.DEV ? (
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        ) : null}
        <Scripts />
      </body>
    </html>
  )
}
