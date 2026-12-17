import { Link, useRouterState } from '@tanstack/react-router'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'

function NotFound() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const lang: Locale =
    pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh'
  const labels = ui[lang].notFound

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <p
          aria-hidden="true"
          className="font-serif text-7xl font-semibold tracking-wide text-clay-300 sm:text-8xl"
        >
          404
        </p>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-espresso-950">
          {labels.title}
        </h1>
        <p className="mt-3 text-base leading-7 text-espresso-600">
          {labels.description}
        </p>
        <Link to={lang === 'en' ? '/en' : '/'} className="btnPrimary mt-8">
          {labels.backHome}
        </Link>
      </div>
    </main>
  )
}

export { NotFound }
