import { useEffect, useRef, useState } from 'react'
import { Check, Mail, MessageCircle, X } from 'lucide-react'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { emailCopiedEvent } from '../lib/email'
import type { CopyToastDetail } from '../lib/email'

type ToastState = CopyToastDetail & { key: number }

function EmailToast({ lang }: { lang: Locale }) {
  const labels = ui[lang].emailToast
  const [toast, setToast] = useState<ToastState | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const keyRef = useRef(0)

  useEffect(() => {
    function handleCopied(event: Event) {
      const detail = (event as CustomEvent<CopyToastDetail>).detail
      keyRef.current += 1
      setToast({ ...detail, key: keyRef.current })
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setToast(null), 5200)
    }

    window.addEventListener(emailCopiedEvent, handleCopied)
    return () => {
      window.removeEventListener(emailCopiedEvent, handleCopied)
      window.clearTimeout(timerRef.current)
    }
  }, [])

  if (!toast) return null

  const isWechat = toast.kind === 'wechat'
  const title = isWechat
    ? toast.copied
      ? labels.wechatCopiedTitle
      : labels.wechatFailedTitle
    : toast.copied
      ? labels.copiedTitle
      : labels.failedTitle
  const detail = isWechat
    ? toast.copied
      ? labels.wechatCopiedDetail
      : labels.wechatFailedDetail
    : toast.copied
      ? labels.copiedDetail
      : labels.failedDetail

  return (
    <div
      key={toast.key}
      role="status"
      aria-live="polite"
      className="copy-toast no-print"
    >
      <span className="copy-toast-icon" aria-hidden="true">
        {toast.copied ? (
          <Check className="icon" />
        ) : isWechat ? (
          <MessageCircle className="icon" />
        ) : (
          <Mail className="icon" />
        )}
      </span>
      <div className="copy-toast-body">
        <p className="copy-toast-title">{title}</p>
        <p className="copy-toast-detail">{detail}</p>
        <p className="copy-toast-value">{toast.value}</p>
      </div>
      <button
        type="button"
        onClick={() => setToast(null)}
        aria-label={labels.close}
        className="copy-toast-close"
      >
        <X className="icon" />
      </button>
      <span aria-hidden="true" className="copy-toast-progress" />
    </div>
  )
}

export { EmailToast }
