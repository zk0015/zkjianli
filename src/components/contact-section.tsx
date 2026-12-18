import {
  ArrowUpRight,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
} from 'lucide-react'
import type { Locale } from '../data/resume'
import { channels, profile } from '../data/resume'
import { ui } from '../data/ui'
import { announceEmailCopied, announceWechatCopied } from '../lib/email'
import { burstPoints } from '../lib/shapes'
import { GithubIcon } from './github-icon'

function ContactSection({ lang }: { lang: Locale }) {
  const copy = ui[lang]
  const c = copy.contact
  const ov = copy.overview

  function ticketLabel(value: string, enLabel: string) {
    return lang === 'zh' ? `${value} / ${enLabel}` : enLabel
  }

  return (
    <div className="contact-board">
      <div className="contact-main">
        <div className="panel-eyebrow">
          <span className="eyebrow-tag">
            {lang === 'zh' ? `${c.eyebrow} / CONTACT` : 'CONTACT'}
          </span>
          <span className="eyebrow-line" aria-hidden="true" />
          <span className="eyebrow-star" aria-hidden="true">
            ✦
          </span>
        </div>
        <h2 className="contact-title">{c.title}</h2>
        <p className="contact-desc">{c.description}</p>
        <div className="contact-actions">
          <a
            href={`mailto:${channels.email}`}
            onClick={() => void announceEmailCopied(channels.email)}
            className="btn btn-black btn-lg"
          >
            {c.emailAction}
            <ArrowUpRight className="icon icon-arrow-up" />
          </a>
          <button
            type="button"
            className="btn btn-paper btn-lg"
            onClick={() => window.print()}
          >
            <Printer className="icon" />
            {copy.hero.savePdf}
          </button>
        </div>
      </div>

      <div className="contact-tickets">
        <a
          className="ticket"
          href={`mailto:${channels.email}`}
          onClick={() => void announceEmailCopied(channels.email)}
        >
          <span className="ticket-icon" aria-hidden="true">
            <Mail className="icon" />
          </span>
          <span className="ticket-info">
            <span className="ticket-label">
              {ticketLabel(c.emailLabel, 'EMAIL')}
            </span>
            <span className="ticket-value">{channels.email}</span>
          </span>
          <span className="ticket-action">
            <Copy className="icon" />
            {ov.copy}
          </span>
        </a>

        <a
          className="ticket"
          href={channels.github}
          target="_blank"
          rel="noreferrer"
        >
          <span className="ticket-icon" aria-hidden="true">
            <GithubIcon className="social-svg" />
          </span>
          <span className="ticket-info">
            <span className="ticket-label">GitHub</span>
            <span className="ticket-value">{channels.githubLabel}</span>
          </span>
          <span className="ticket-action">
            <ArrowUpRight className="icon icon-arrow-up" />
          </span>
        </a>

        <button
          type="button"
          className="ticket"
          onClick={() => void announceWechatCopied(channels.wechat)}
        >
          <span className="ticket-icon" aria-hidden="true">
            <MessageCircle className="icon" />
          </span>
          <span className="ticket-info">
            <span className="ticket-label">
              {ticketLabel(c.wechatLabel, 'WECHAT')}
            </span>
            <span className="ticket-value">{channels.wechat}</span>
          </span>
          <span className="ticket-action">
            <Copy className="icon" />
            {ov.copy}
          </span>
        </button>

        <div className="ticket ticket-static">
          <span className="ticket-icon" aria-hidden="true">
            <MapPin className="icon" />
          </span>
          <span className="ticket-info">
            <span className="ticket-label">
              {ticketLabel(c.locationLabel, 'LOCATION')}
            </span>
            <span className="ticket-value">{profile.location[lang]}</span>
          </span>
        </div>
      </div>

      <div className="contact-burst" aria-hidden="true">
        <svg viewBox="0 0 200 200" focusable="false">
          <polygon
            points={burstPoints(13, 92, 72)}
            fill="#FF8A5B"
            stroke="#111"
            strokeWidth={5}
            strokeLinejoin="round"
          />
        </svg>
        <span className="hand">
          {c.sayHiLine1}
          <br />
          {c.sayHiLine2}
        </span>
      </div>
    </div>
  )
}

export { ContactSection }
