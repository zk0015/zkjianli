import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Mail,
  MapPin,
  Printer,
  Sparkles,
} from 'lucide-react'
import type { Locale } from '../data/resume'
import { channels, profile } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied } from '../lib/email'
import type { ResumeTab } from '../lib/tabs'
import { GithubIcon } from './github-icon'

interface HeroProps {
  lang: Locale
  onSelectTab: (tab: ResumeTab) => void
}

function Hero({ lang, onSelectTab }: HeroProps) {
  const labels = ui[lang].hero
  const contactLabels = ui[lang].contact
  const avatarSrc = profile.avatar
    ? `${import.meta.env.BASE_URL}${profile.avatar.replace(/^\//, '')}`
    : ''

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 -z-10"
      >
        <div className="driftA absolute -right-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-clay-200/55 blur-3xl" />
        <div className="driftB absolute -left-32 top-1/2 h-96 w-96 rounded-full bg-[#ecd9b8]/60 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(120,85,60,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-20 lg:pb-16">
        <div className="heroStagger">
          <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-clay-700">
            <span aria-hidden="true" className="h-px w-8 bg-clay-500" />
            {profile.greeting[lang]}
          </p>
          <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-espresso-950 sm:text-6xl lg:text-7xl">
            {profile.name[lang]}
          </h1>
          <p className="mt-4 text-lg font-semibold tracking-wide text-clay-700 sm:text-xl">
            {profile.role[lang]}
          </p>
          <p className="mt-6 max-w-xl font-serif text-2xl leading-snug text-espresso-800 sm:text-[1.7rem]">
            {profile.headline[lang]}
          </p>
          <p className="mt-5 max-w-xl text-base leading-8 text-espresso-600">
            {profile.summary[lang]}
          </p>

          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                onSelectTab('contact')
              }}
              className="btnPrimary group"
            >
              {labels.contactMe}
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btnSecondary group"
            >
              <Printer
                aria-hidden="true"
                className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
              />
              {labels.savePdf}
            </button>
            <div
              role="group"
              aria-label={labels.socialLabel}
              className="ml-1 flex items-center gap-2"
            >
              <a
                href={channels.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub · ${channels.githubLabel}`}
                className="iconButton"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${channels.email}`}
                onClick={() => void announceEmailCopied(channels.email)}
                aria-label={contactLabels.emailLabel}
                className="iconButton"
              >
                <Mail aria-hidden="true" className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-ivory-300 pt-6">
            {profile.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse gap-1">
                <dt className="text-xs leading-5 text-espresso-600">
                  {stat.label[lang]}
                </dt>
                <dd className="font-serif text-3xl font-semibold text-espresso-950">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="heroRise heroRiseDelay1 no-print relative mx-auto w-full max-w-[26.5rem] lg:max-w-[27rem]">
          <div
            aria-hidden="true"
            className="no-print absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[2.25rem] border border-clay-200 bg-clay-100/70"
          />

          <div className="relative rounded-[2.25rem] border border-ivory-300 bg-ivory-50/95 p-6 shadow-[0_30px_80px_-40px_rgba(68,40,22,0.5)] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-espresso-500">
                {labels.profileTag}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#eef3e6] px-3 py-1 text-[0.7rem] font-medium text-[#4d603f]">
                <span
                  aria-hidden="true"
                  className="pulseDot h-1.5 w-1.5 rounded-full bg-[#6f8a5b]"
                />
                {profile.availability[lang]}
              </span>
            </div>

            <div className="relative mt-5 aspect-[4/3.1] overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-clay-100 via-ivory-200 to-[#e7c39f]">
              <div
                aria-hidden="true"
                className="no-print absolute -right-12 -top-14 h-48 w-48 rounded-full border border-clay-300/60"
              />
              <div
                aria-hidden="true"
                className="no-print absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-clay-300/50"
              />
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={`${profile.name[lang]} · ${labels.avatarAlt}`}
                  className="relative h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center">
                  <span className="font-serif text-7xl font-semibold tracking-wider text-clay-700/85 sm:text-8xl">
                    {profile.initials}
                  </span>
                  <span className="mt-2 px-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-espresso-600/85">
                    {profile.role[lang]}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-serif text-2xl font-semibold text-espresso-950">
                  {profile.name[lang]}
                </p>
                <p className="mt-0.5 text-sm text-espresso-600">
                  {profile.role[lang]}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ivory-100 px-3 py-1.5 text-xs font-medium text-espresso-700">
                <MapPin
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-clay-600"
                />
                {profile.location[lang]}
              </span>
            </div>

            <div className="mt-5 border-t border-ivory-300 pt-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-espresso-500">
                {labels.contactTitle}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-espresso-700">
                <li>
                  <a
                    href={`mailto:${channels.email}`}
                    onClick={() => void announceEmailCopied(channels.email)}
                    className="group flex items-center gap-2.5 rounded-lg transition-colors hover:text-clay-700"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ivory-200 text-clay-700">
                      <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="break-all">{channels.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={channels.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2.5 rounded-lg transition-colors hover:text-clay-700"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ivory-200 text-clay-700">
                      <GithubIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{channels.githubLabel}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto h-3.5 w-3.5 text-espresso-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay-700"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="floatSlow absolute -bottom-10 -left-4 hidden items-center gap-3 rounded-2xl border border-ivory-300 bg-ivory-50/95 px-4 py-3 shadow-[0_18px_40px_-24px_rgba(68,40,22,0.55)] sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-clay-100 text-clay-700">
              <BriefcaseBusiness aria-hidden="true" className="h-4.5 w-4.5" />
            </span>
            <span className="text-sm font-medium text-espresso-800">
              {labels.experienceBadge}
            </span>
          </div>

          <Sparkles
            aria-hidden="true"
            className="floatSlow no-print absolute -right-4 -top-5 hidden h-9 w-9 text-clay-500/80 sm:block"
          />
        </div>
      </div>
    </section>
  )
}

export { Hero }
