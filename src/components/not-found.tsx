import { Link, useRouterState } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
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
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-sticker" aria-hidden="true">
          Lost!
        </span>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>{labels.title}</h1>
        <p>{labels.description}</p>
        <Link to={lang === 'en' ? '/en' : '/'} className="btn btn-black">
          {labels.backHome}
          <ArrowRight className="icon icon-arrow-right" />
        </Link>
      </div>
    </main>
  )
}

export { NotFound }
