import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import type { Locale } from '../data/resume'
import { channels, profile } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied } from '../lib/email'
import { GithubIcon } from './github-icon'
import { Reveal } from './reveal'

interface ChannelItem {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: string
  href: string
  external?: boolean
}

function ContactSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const labels = copy.contact

  const channelItems: ChannelItem[] = [
    {
      icon: Mail,
      label: labels.emailLabel,
      value: channels.email,
      href: `mailto:${channels.email}`,
    },
    {
      icon: GithubIcon,
      label: labels.githubLabel,
      value: channels.githubLabel,
      href: channels.github,
      external: true,
    },
    {
      icon: MessageCircle,
      label: labels.wechatLabel,
      value: channels.wechat,
      href: '',
    },
    {
      icon: MapPin,
      label: labels.locationLabel,
      value: profile.location[lang],
      href: '',
    },
  ]

  return (
    <section id="contact" className="pt-10 pb-20 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="printLight relative overflow-hidden rounded-[2.25rem] bg-espresso-900 px-6 py-12 text-ivory-100 shadow-[0_36px_90px_-50px_rgba(45,26,15,0.9)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="no-print pointer-events-none absolute inset-0"
            >
              <div className="driftA absolute -right-24 -top-24 h-80 w-80 rounded-full bg-clay-500/30 blur-3xl" />
              <div className="driftB absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-clay-400/15 blur-3xl" />
              <span className="absolute bottom-0 right-4 hidden select-none font-serif text-[12rem] font-semibold leading-none text-white/[0.045] lg:block">
                {profile.initials}
              </span>
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-clay-300">
                  <span className="font-serif text-sm tracking-normal">
                    {labels.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-clay-400/70"
                  />
                  <span>{labels.eyebrow}</span>
                </p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ivory-50 sm:text-4xl">
                  {labels.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-ivory-100/75">
                  {labels.description}
                </p>

                <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${channels.email}`}
                    onClick={() => void announceEmailCopied(channels.email)}
                    className="pressable group inline-flex items-center justify-center gap-2 rounded-full bg-clay-400 px-6 py-3 text-sm font-semibold text-espresso-950 shadow-[0_14px_30px_-14px_rgba(204,106,69,0.9)] transition duration-300 hover:-translate-y-0.5 hover:bg-clay-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory-50"
                  >
                    <Mail
                      aria-hidden="true"
                      className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
                    />
                    {labels.emailAction}
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="pressable group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-ivory-50 transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory-50"
                  >
                    <Printer
                      aria-hidden="true"
                      className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
                    />
                    {copy.hero.savePdf}
                  </button>
                </div>
              </div>

              <div className="printSurface rounded-3xl border border-white/10 bg-white/[0.06] p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ivory-100/70">
                  {labels.channelsTitle}
                </p>
                <ul className="mt-3">
                  {channelItems.map((item, index) => {
                    const Icon = item.icon
                    const content = (
                      <>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-clay-200 transition-colors duration-300 group-hover:bg-white/15">
                          <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ivory-100/65">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block break-all text-sm font-medium text-ivory-50">
                            {item.value}
                          </span>
                        </span>
                        {item.external ? (
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-ivory-100/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay-200"
                          />
                        ) : null}
                      </>
                    )

                    return (
                      <li
                        key={item.label}
                        className={
                          index > 0 ? 'border-t border-white/10' : undefined
                        }
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            {...(item.external
                              ? { target: '_blank', rel: 'noreferrer' }
                              : {})}
                            onClick={
                              item.href.startsWith('mailto:')
                                ? () => void announceEmailCopied(channels.email)
                                : undefined
                            }
                            className="group flex items-center gap-3.5 rounded-xl py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-200"
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="flex items-center gap-3.5 py-3.5">
                            {content}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export { ContactSection }
