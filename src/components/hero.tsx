import { ArrowRight, ArrowUpRight, Mail, Printer } from 'lucide-react'
import type { Locale } from '../data/resume'
import { channels, profile } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied } from '../lib/email'
import { burstPoints } from '../lib/shapes'
import type { ResumeTab } from '../lib/tabs'
import { GithubIcon } from './github-icon'

interface HeroProps {
  lang: Locale
  onSelectTab: (tab: ResumeTab) => void
}

function splitHeadline(lang: Locale, headline: string) {
  if (lang === 'zh') {
    const index = headline.indexOf('，')
    if (index >= 0) {
      return { lead: headline.slice(0, index + 1), mark: headline.slice(index + 1) }
    }
  } else {
    const index = headline.indexOf(', ')
    if (index >= 0) {
      return { lead: headline.slice(0, index + 1), mark: headline.slice(index + 2) }
    }
  }
  return { lead: '', mark: headline }
}

function Hero({ lang, onSelectTab }: HeroProps) {
  const copy = ui[lang]
  const labels = copy.hero
  const parts = splitHeadline(lang, profile.headline[lang])
  const display = labels.display
  const avatarSrc = `${import.meta.env.BASE_URL}hero-character.png`

  return (
    <section id="hero" className="hero" aria-label={profile.name[lang]}>
      <div className="hero-inner">
        <div className="hero-deco-checker checker" aria-hidden="true" />
        <div className="hero-deco-stripes" aria-hidden="true" />
        <div className="hero-deco-star" aria-hidden="true">
          ✦
        </div>

        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="tag tag-black">{labels.kicker}</span>
            <span className="hero-hello">
              {profile.greeting[lang]}{' '}
              <span className="hello-name">{profile.name[lang]}</span>
            </span>
            <span className="tag tag-lime">{profile.role[lang]}</span>
          </div>

          <h1
            className="hero-title"
            aria-label={`${profile.name[lang]} — ${profile.headline[lang]}`}
          >
            <span aria-hidden="true">
              <span className="hero-line hero-line-1">{display[0]}.</span>
              <span className="hero-line hero-line-2">
                <span className="marker">{display[1]}.</span>
              </span>
              <span className="hero-line hero-line-3">{display[2]}.</span>
            </span>
          </h1>

          <p className="hero-headline">
            {parts.lead}
            {lang === 'en' && parts.lead ? ' ' : ''}
            <span className="marker-hl">{parts.mark}</span>
          </p>

          <p className="hero-role-line">
            <span>{labels.nameplateRole}</span>
            <span className="slash" aria-hidden="true">
              /
            </span>
            <span>{profile.availability[lang]}</span>
          </p>

          <p className="hero-summary">{profile.summary[lang]}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-black btn-lg"
              onClick={() => onSelectTab('contact')}
            >
              {labels.contactMe}
              <ArrowUpRight className="icon icon-arrow-up" />
            </button>
            <button
              type="button"
              className="link-arrow"
              onClick={() => onSelectTab('projects')}
            >
              {labels.viewProjects}
              <ArrowRight className="icon icon-arrow-right" />
            </button>
            <button
              type="button"
              className="link-arrow"
              onClick={() => onSelectTab('about')}
            >
              {labels.readArticles}
              <ArrowRight className="icon icon-arrow-right" />
            </button>
            <div
              className="hero-socials"
              role="group"
              aria-label={labels.socialLabel}
            >
              <a
                className="social-btn"
                href={channels.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub · ${channels.githubLabel}`}
              >
                <GithubIcon className="social-svg" />
              </a>
              <button
                type="button"
                className="social-btn"
                onClick={() => void announceEmailCopied(channels.email)}
                aria-label={copy.contact.emailLabel}
                title={copy.contact.emailLabel}
              >
                <Mail className="icon" />
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => window.print()}
                aria-label={labels.savePdf}
                title={labels.savePdf}
              >
                <Printer className="icon" />
              </button>
            </div>
          </div>

          <dl className="hero-stats">
            {profile.stats.map((stat) => (
              <div key={stat.label.en} className="stat">
                <dd>{stat.value}</dd>
                <dt>{stat.label[lang]}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-back" aria-hidden="true" />
          <div className="burst" aria-hidden="true">
            <svg viewBox="0 0 200 200" focusable="false">
              <polygon
                points={burstPoints()}
                fill="#FF8A5B"
                stroke="#111"
                strokeWidth={5}
                strokeLinejoin="round"
              />
            </svg>
            <span className="burst-text">
              {labels.burstLine1}
              <br />
              {labels.burstLine2}
            </span>
          </div>
          <div className="poster-frame">
            <span className="poster-tape" aria-hidden="true" />
            <img
              className="poster-img"
              src={avatarSrc}
              alt={labels.characterAlt}
              width={912}
              height={1152}
            />
            <span className="sticker-code" aria-hidden="true">
              {'</>'}
            </span>
            <span className="sticker-open">
              <span className="pulse-dot" aria-hidden="true" />
              {profile.availability[lang]}
            </span>
            <div className="nameplate">
              <span className="np-mark" aria-hidden="true">
                {profile.initials}
              </span>
              <span className="np-text">
                <span className="np-name">{profile.name[lang]}</span>
                <span className="np-role">{labels.nameplateRole}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Hero }
